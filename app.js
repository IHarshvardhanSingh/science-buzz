/* Science Buzz homepage renderer — keeps the complete published archive visible. */
// Public email subscriptions are handled by a separate Worker. Content Studio
// continues to use its independently configured science-buzz-api Worker.
const SCIENCE_BUZZ_SUBSCRIPTIONS_WORKER = "https://science-buzz-subscriptions.harshvardhansinghsolanki.workers.dev";

const $ = (selector) => document.querySelector(selector);
const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));
const formatDate = (value) => {
  if (!value) return "Date not available";
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? escapeHTML(value) : date.toLocaleDateString(undefined, {
    day: "numeric", month: "long", year: "numeric"
  });
};

function resolveFactImage(image) {
  if (!image) return "";
  const raw = String(image).trim();
  if (/^(https?:)?\/\//i.test(raw) || raw.startsWith("data:")) return raw;
  let path = raw.replace(/^\.\//, "");
  // GitHub Pages is hosted below /science-buzz/, so root-relative asset paths
  // must be resolved against the project rather than the domain root.
  path = path.replace(/^\/+/, "");
  if (path.startsWith("science-buzz/")) path = path.slice("science-buzz/".length);
  return new URL(path, document.baseURI).href;
}

function factArticleUrl(fact) {
  return fact.article || `facts/${String(fact.title || "science-fact").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}-${fact.date || "undated"}/`;
}

async function loadPublishedFacts() {
  const response = await fetch(`content.json?v=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`Science Buzz content could not be loaded (${response.status}).`);
  const data = await response.json();
  if (!Array.isArray(data.facts)) throw new Error("The published content file does not contain a facts list.");
  return data.facts
    .filter((fact) => fact && typeof fact === "object" && fact.title)
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
}

function showImage(imageElement, fallbackElement, imagePath, alt) {
  if (!imageElement || !fallbackElement) return;
  imageElement.onerror = () => {
    imageElement.hidden = true;
    fallbackElement.hidden = false;
    fallbackElement.textContent = "⚛ Image unavailable";
  };
  imageElement.onload = () => {
    imageElement.hidden = false;
    fallbackElement.hidden = true;
  };
  const src = resolveFactImage(imagePath);
  if (!src) {
    imageElement.hidden = true;
    fallbackElement.hidden = false;
    fallbackElement.textContent = "⚛ Science Buzz";
    return;
  }
  imageElement.alt = alt || "Science Buzz fact image";
  imageElement.src = src;
}

function renderArchive(facts) {
  const grid = $("#grid");
  const filter = $("#filter");
  if (!grid) return;

  if (filter) {
    const selected = filter.value || "all";
    const categories = [...new Set(facts.map((fact) => fact.category).filter(Boolean))]
      .sort((a, b) => String(a).localeCompare(String(b)));
    filter.innerHTML = '<option value="all">All topics</option>' + categories
      .map((category) => `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`).join("");
    filter.value = categories.includes(selected) ? selected : "all";
  }

  const draw = () => {
    const category = filter?.value || "all";
    const visibleFacts = facts.filter((fact) => category === "all" || fact.category === category);
    if (!visibleFacts.length) {
      grid.innerHTML = '<p class="archive-empty">No facts are available in this topic yet.</p>';
      return;
    }
    grid.innerHTML = visibleFacts.map((fact) => {
      const image = resolveFactImage(fact.image);
      const url = factArticleUrl(fact);
      return `<article class="item">
        <a class="fact-card-link" href="${url}" aria-label="Read ${escapeHTML(fact.title)}">
          ${image ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(fact.title)}" loading="lazy" onerror="this.hidden=true">` : '<div class="fact-card-placeholder">⚛</div>'}
          <div class="inside">
            <div class="meta"><span class="tag">${escapeHTML(fact.category || "Science")}</span><time>${formatDate(fact.date)}</time></div>
            <h3>${escapeHTML(fact.title)}</h3>
            <p>${escapeHTML(fact.headline || fact.description || "Discover the science behind this fact.")}</p>
            <span class="fact-read-more">Read fact ↗</span>
          </div>
        </a>
      </article>`;
    }).join("");
  };
  if (filter) filter.onchange = draw;
  draw();

  const heading = $("#explore h2");
  if (heading) heading.textContent = `Explore the Wonders of Science (${facts.length} facts)`;
}

function renderToday(facts) {
  if (!facts.length) {
    const title = $("#today-title");
    if (title) title.textContent = "New science facts are coming soon.";
    return;
  }
  const today = new Date().toISOString().slice(0, 10);
  const fact = facts.find((item) => item.date === today) || facts[0];
  const setText = (selector, value) => { const element = $(selector); if (element) element.textContent = value || ""; };
  setText("#today-title", fact.title);
  setText("#today-date", formatDate(fact.date));
  setText("#today-category", fact.category || "Science");
  setText("#today-headline", fact.headline || fact.title);
  setText("#today-description", fact.description || "");
  setText("#today-source", fact.source || "Science Buzz");
  const readLink = $("#today-read");
  if (readLink) readLink.href = factArticleUrl(fact);
  showImage($("#today-image"), $("#image-fallback"), fact.image, fact.title);

  const shareButton = $("#share-btn");
  if (shareButton) shareButton.onclick = async () => {
    const shareData = { title: fact.title, text: `${fact.title} — Science Buzz`, url: location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else { await navigator.clipboard.writeText(shareData.url); alert("Science Buzz link copied!"); }
    } catch (error) {
      if (error.name !== "AbortError") alert(shareData.url);
    }
  };
}

function setupSubscription() {
  const form = $("#subscribe-form");
  if (!form) return;
  const status = $("#subscribe-status");
  const button = form.querySelector("button");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "Sending your confirmation email…";
    status.className = "subscribe-status";
    button.disabled = true;
    const values = new FormData(form);
    try {
      const response = await fetch(`${SCIENCE_BUZZ_SUBSCRIPTIONS_WORKER}/api/subscribe`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.get("name"),
          email: values.get("email"),
          website: values.get("website") || ""
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Subscription could not be completed.");
      status.textContent = result.message || "Please check your inbox to confirm your subscription.";
      status.className = "subscribe-status success";
      form.reset();
    } catch (error) {
      status.textContent = error.message || "Something went wrong. Please try again.";
      status.className = "subscribe-status error";
    } finally { button.disabled = false; }
  });
}

(async function initScienceBuzz() {
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
  setupSubscription();
  try {
    const facts = await loadPublishedFacts();
    renderToday(facts);
    renderArchive(facts); // Render every published fact; no arbitrary limit or pagination.
  } catch (error) {
    console.error("Science Buzz archive error:", error);
    const title = $("#today-title");
    if (title) title.textContent = "Science facts are temporarily unavailable.";
    const grid = $("#grid");
    if (grid) grid.innerHTML = '<p class="archive-empty">We could not load the fact archive. Please refresh shortly.</p>';
  }
})();
