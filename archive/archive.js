(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[char]));
  const formatDate = (value) => {
    if (!value) return "Date not available";
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime()) ? escapeHTML(value) :
      date.toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});
  };
  const assetUrl = (value) => {
    if (!value) return "";
    const raw = String(value).trim();
    if (/^(https?:)?\/\//i.test(raw) || raw.startsWith("data:")) return raw;
    return new URL(`../${raw.replace(/^\.\//,"").replace(/^\//,"")}`,document.baseURI).href;
  };
  const articleUrl = (fact) => {
    const path = fact.article || `facts/${String(fact.title||"science-fact").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}-${fact.date||"undated"}/`;
    return `../${String(path).replace(/^\.\//,"").replace(/^\//,"")}`;
  };
  let allFacts = [];
  const search = $("#archive-search"), category = $("#category-filter"), sort = $("#sort-order");
  const grid = $("#archive-grid"), results = $("#results-count"), clear = $("#clear-filters");
  function render() {
    const term = (search.value || "").trim().toLowerCase();
    const topic = category.value;
    const order = sort.value;
    let facts = allFacts.filter(f => {
      const haystack = [f.title,f.headline,f.description,f.category,f.source].join(" ").toLowerCase();
      return (topic === "all" || f.category === topic) && (!term || haystack.includes(term));
    });
    facts.sort((a,b) => {
      if (order === "title") return String(a.title||"").localeCompare(String(b.title||""));
      const diff = String(b.date||"").localeCompare(String(a.date||""));
      return order === "oldest" ? -diff : diff;
    });
    results.textContent = `Showing ${facts.length} of ${allFacts.length} published ${allFacts.length===1?"fact":"facts"}`;
    clear.hidden = !term && topic === "all" && order === "newest";
    if (!facts.length) {
      grid.innerHTML = `<div class="empty-state"><strong>No matching discoveries found.</strong><span>Try another keyword or clear your filters.</span></div>`;
      return;
    }
    grid.innerHTML = facts.map(f => {
      const image = assetUrl(f.image);
      const excerpt = f.headline || f.description || "Explore the science behind this discovery.";
      return `<article class="archive-card"><a class="archive-card-link" href="${escapeHTML(articleUrl(f))}">
        ${image ? `<img class="archive-card-image" src="${escapeHTML(image)}" alt="${escapeHTML(f.title)}" loading="lazy" onerror="this.style.display='none'">` : `<div class="archive-card-placeholder" aria-hidden="true">⚛</div>`}
        <div class="archive-card-body"><div class="card-meta"><span class="card-topic">${escapeHTML(f.category||"Science")}</span><time class="card-date" datetime="${escapeHTML(f.date||"")}">${formatDate(f.date)}</time></div>
        <h3>${escapeHTML(f.title)}</h3><p>${escapeHTML(excerpt)}</p><span class="card-read">READ THE FACT ↗</span></div></a></article>`;
    }).join("");
  }
  async function init() {
    $("#year").textContent = new Date().getFullYear();
    try {
      const response = await fetch(`../content.json?v=${Date.now()}`,{cache:"no-store"});
      if (!response.ok) throw new Error(`Content request failed (${response.status})`);
      const data = await response.json();
      if (!Array.isArray(data.facts)) throw new Error("The facts list is missing.");
      allFacts = data.facts.filter(f => f && typeof f === "object" && f.title)
        .sort((a,b)=>String(b.date||"").localeCompare(String(a.date||"")));
      const topics = [...new Set(allFacts.map(f=>f.category).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
      category.innerHTML = `<option value="all">All topics</option>` + topics.map(t=>`<option value="${escapeHTML(t)}">${escapeHTML(t)}</option>`).join("");
      $("#total-count").textContent = allFacts.length;
      $("#topic-count").textContent = topics.length;
      render();
    } catch (error) {
      console.error("Science Buzz Fact Archive:",error);
      grid.hidden = true; $("#archive-error").hidden = false;
      results.textContent = "The archive could not be loaded.";
      $("#total-count").textContent = "—"; $("#topic-count").textContent = "—";
    }
  }
  search.addEventListener("input",render);
  category.addEventListener("change",render);
  sort.addEventListener("change",render);
  clear.addEventListener("click",()=>{search.value="";category.value="all";sort.value="newest";render();});
  init();
})();