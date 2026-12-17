const QUESTION_BANK = [
  {
    "id": "q01",
    "topic": "Physics",
    "difficulty": "Beginner",
    "question": "Which unit is used to measure electric current?",
    "options": [
      {
        "label": "Ampere",
        "key": "A"
      },
      {
        "label": "Volt",
        "key": "B"
      },
      {
        "label": "Ohm",
        "key": "C"
      },
      {
        "label": "Watt",
        "key": "D"
      }
    ],
    "answer": "A",
    "explanation": "Electric current is measured in amperes (A). Volt measures potential difference, ohm measures resistance and watt measures power."
  },
  {
    "id": "q02",
    "topic": "Physics",
    "difficulty": "Beginner",
    "question": "What is the approximate speed of light in a vacuum?",
    "options": [
      {
        "label": "3 × 10⁶ m/s",
        "key": "A"
      },
      {
        "label": "3 × 10⁸ m/s",
        "key": "B"
      },
      {
        "label": "3 × 10¹⁰ m/s",
        "key": "C"
      },
      {
        "label": "3 × 10⁵ m/s",
        "key": "D"
      }
    ],
    "answer": "B",
    "explanation": "The speed of light in a vacuum is approximately 299,792,458 metres per second, commonly rounded to 3 × 10⁸ m/s."
  },
  {
    "id": "q03",
    "topic": "Physics",
    "difficulty": "Intermediate",
    "question": "Which principle explains why a rocket moves forward as gases are expelled backward?",
    "options": [
      {
        "label": "Conservation of energy only",
        "key": "A"
      },
      {
        "label": "Newton's third law",
        "key": "B"
      },
      {
        "label": "Archimedes' principle",
        "key": "C"
      },
      {
        "label": "Pascal's law",
        "key": "D"
      }
    ],
    "answer": "B",
    "explanation": "The expelled gases exert a backward force; the rocket experiences an equal and opposite forward force, consistent with Newton's third law."
  },
  {
    "id": "q04",
    "topic": "Physics",
    "difficulty": "Intermediate",
    "question": "A 2 kg object accelerates at 3 m/s². What net force acts on it?",
    "options": [
      {
        "label": "1.5 N",
        "key": "A"
      },
      {
        "label": "5 N",
        "key": "B"
      },
      {
        "label": "6 N",
        "key": "C"
      },
      {
        "label": "9 N",
        "key": "D"
      }
    ],
    "answer": "C",
    "explanation": "Newton's second law gives F = ma = 2 × 3 = 6 newtons."
  },
  {
    "id": "q05",
    "topic": "Physics",
    "difficulty": "Advanced",
    "question": "In a series circuit containing three resistors, which quantity is the same through every resistor?",
    "options": [
      {
        "label": "Potential difference",
        "key": "A"
      },
      {
        "label": "Current",
        "key": "B"
      },
      {
        "label": "Resistance",
        "key": "C"
      },
      {
        "label": "Power",
        "key": "D"
      }
    ],
    "answer": "B",
    "explanation": "A series circuit has only one path for charge flow, so the same current passes through each component."
  },
  {
    "id": "q06",
    "topic": "Chemistry",
    "difficulty": "Beginner",
    "question": "What is the chemical symbol for sodium?",
    "options": [
      {
        "label": "So",
        "key": "A"
      },
      {
        "label": "S",
        "key": "B"
      },
      {
        "label": "Na",
        "key": "C"
      },
      {
        "label": "Sd",
        "key": "D"
      }
    ],
    "answer": "C",
    "explanation": "Sodium's symbol is Na, derived from its Latin name natrium."
  },
  {
    "id": "q07",
    "topic": "Chemistry",
    "difficulty": "Beginner",
    "question": "A solution with a pH of 3 is best described as:",
    "options": [
      {
        "label": "Acidic",
        "key": "A"
      },
      {
        "label": "Neutral",
        "key": "B"
      },
      {
        "label": "Basic",
        "key": "C"
      },
      {
        "label": "Always pure water",
        "key": "D"
      }
    ],
    "answer": "A",
    "explanation": "A pH below 7 is acidic under the usual aqueous pH scale at room temperature."
  },
  {
    "id": "q08",
    "topic": "Chemistry",
    "difficulty": "Intermediate",
    "question": "Which type of bond forms when atoms share pairs of electrons?",
    "options": [
      {
        "label": "Ionic",
        "key": "A"
      },
      {
        "label": "Metallic",
        "key": "B"
      },
      {
        "label": "Covalent",
        "key": "C"
      },
      {
        "label": "Hydrogen",
        "key": "D"
      }
    ],
    "answer": "C",
    "explanation": "A covalent bond involves sharing electron pairs between atoms."
  },
  {
    "id": "q09",
    "topic": "Chemistry",
    "difficulty": "Intermediate",
    "question": "How many atoms are present in one molecule of water, H₂O?",
    "options": [
      {
        "label": "Two",
        "key": "A"
      },
      {
        "label": "Three",
        "key": "B"
      },
      {
        "label": "Four",
        "key": "C"
      },
      {
        "label": "Five",
        "key": "D"
      }
    ],
    "answer": "B",
    "explanation": "H₂O contains two hydrogen atoms and one oxygen atom, making three atoms in total."
  },
  {
    "id": "q10",
    "topic": "Chemistry",
    "difficulty": "Advanced",
    "question": "Which particle determines the atomic number of an element?",
    "options": [
      {
        "label": "Neutron",
        "key": "A"
      },
      {
        "label": "Electron",
        "key": "B"
      },
      {
        "label": "Proton",
        "key": "C"
      },
      {
        "label": "Nucleon pair",
        "key": "D"
      }
    ],
    "answer": "C",
    "explanation": "The atomic number equals the number of protons in the nucleus."
  },
  {
    "id": "q11",
    "topic": "Biology",
    "difficulty": "Beginner",
    "question": "Which organelle is commonly called the powerhouse of the cell?",
    "options": [
      {
        "label": "Ribosome",
        "key": "A"
      },
      {
        "label": "Mitochondrion",
        "key": "B"
      },
      {
        "label": "Golgi apparatus",
        "key": "C"
      },
      {
        "label": "Lysosome",
        "key": "D"
      }
    ],
    "answer": "B",
    "explanation": "Mitochondria generate much of the ATP used by eukaryotic cells through cellular respiration."
  },
  {
    "id": "q12",
    "topic": "Biology",
    "difficulty": "Beginner",
    "question": "Which molecule carries hereditary information in most living organisms?",
    "options": [
      {
        "label": "ATP",
        "key": "A"
      },
      {
        "label": "DNA",
        "key": "B"
      },
      {
        "label": "Glucose",
        "key": "C"
      },
      {
        "label": "Cellulose",
        "key": "D"
      }
    ],
    "answer": "B",
    "explanation": "DNA stores hereditary information in most organisms; some viruses use RNA as their genetic material."
  },
  {
    "id": "q13",
    "topic": "Biology",
    "difficulty": "Intermediate",
    "question": "Which blood cells are primarily responsible for transporting oxygen?",
    "options": [
      {
        "label": "Platelets",
        "key": "A"
      },
      {
        "label": "White blood cells",
        "key": "B"
      },
      {
        "label": "Red blood cells",
        "key": "C"
      },
      {
        "label": "Plasma cells",
        "key": "D"
      }
    ],
    "answer": "C",
    "explanation": "Red blood cells contain haemoglobin, which binds and transports oxygen."
  },
  {
    "id": "q14",
    "topic": "Biology",
    "difficulty": "Intermediate",
    "question": "What is the main function of plant stomata?",
    "options": [
      {
        "label": "Absorb minerals from soil",
        "key": "A"
      },
      {
        "label": "Exchange gases and regulate water loss",
        "key": "B"
      },
      {
        "label": "Anchor roots",
        "key": "C"
      },
      {
        "label": "Transport sugars through the stem",
        "key": "D"
      }
    ],
    "answer": "B",
    "explanation": "Stomata are pores that regulate gas exchange and water vapour loss, mainly through opening and closing of guard cells."
  },
  {
    "id": "q15",
    "topic": "Biology",
    "difficulty": "Advanced",
    "question": "During meiosis, the chromosome number in daughter cells is generally:",
    "options": [
      {
        "label": "Doubled",
        "key": "A"
      },
      {
        "label": "Halved",
        "key": "B"
      },
      {
        "label": "Unchanged in every case",
        "key": "C"
      },
      {
        "label": "Tripled",
        "key": "D"
      }
    ],
    "answer": "B",
    "explanation": "Meiosis reduces the chromosome number by half, producing haploid cells from a diploid parent cell."
  },
  {
    "id": "q16",
    "topic": "Space",
    "difficulty": "Beginner",
    "question": "Which planet is known as the Red Planet?",
    "options": [
      {
        "label": "Venus",
        "key": "A"
      },
      {
        "label": "Mars",
        "key": "B"
      },
      {
        "label": "Jupiter",
        "key": "C"
      },
      {
        "label": "Mercury",
        "key": "D"
      }
    ],
    "answer": "B",
    "explanation": "Mars appears reddish because iron minerals in its surface soil have oxidised, or rusted."
  },
  {
    "id": "q17",
    "topic": "Space",
    "difficulty": "Beginner",
    "question": "What is the name of the galaxy that contains our Solar System?",
    "options": [
      {
        "label": "Andromeda",
        "key": "A"
      },
      {
        "label": "Whirlpool",
        "key": "B"
      },
      {
        "label": "Milky Way",
        "key": "C"
      },
      {
        "label": "Sombrero",
        "key": "D"
      }
    ],
    "answer": "C",
    "explanation": "Our Solar System is located in the Milky Way galaxy."
  },
  {
    "id": "q18",
    "topic": "Space",
    "difficulty": "Intermediate",
    "question": "What primarily causes the phases of the Moon?",
    "options": [
      {
        "label": "Earth's shadow always covering part of the Moon",
        "key": "A"
      },
      {
        "label": "Changing positions of the Sun, Earth and Moon as the Moon orbits Earth",
        "key": "B"
      },
      {
        "label": "Clouds in Earth's atmosphere",
        "key": "C"
      },
      {
        "label": "Changes in the Moon's own brightness",
        "key": "D"
      }
    ],
    "answer": "B",
    "explanation": "As the Moon orbits Earth, we see different portions of its sunlit half. Earth's shadow causes lunar eclipses, not the regular phases."
  },
  {
    "id": "q19",
    "topic": "Space",
    "difficulty": "Intermediate",
    "question": "Which object is at the centre of our Solar System?",
    "options": [
      {
        "label": "Earth",
        "key": "A"
      },
      {
        "label": "Jupiter",
        "key": "B"
      },
      {
        "label": "The Sun",
        "key": "C"
      },
      {
        "label": "The Moon",
        "key": "D"
      }
    ],
    "answer": "C",
    "explanation": "The Sun is the star at the centre of the Solar System, and the planets orbit it."
  },
  {
    "id": "q20",
    "topic": "Space",
    "difficulty": "Advanced",
    "question": "A light-year is a unit of:",
    "options": [
      {
        "label": "Time",
        "key": "A"
      },
      {
        "label": "Distance",
        "key": "B"
      },
      {
        "label": "Brightness",
        "key": "C"
      },
      {
        "label": "Mass",
        "key": "D"
      }
    ],
    "answer": "B",
    "explanation": "A light-year is the distance light travels in a vacuum in one year."
  },
  {
    "id": "q21",
    "topic": "Technology",
    "difficulty": "Beginner",
    "question": "What does CPU stand for?",
    "options": [
      {
        "label": "Central Processing Unit",
        "key": "A"
      },
      {
        "label": "Computer Power Utility",
        "key": "B"
      },
      {
        "label": "Core Program Upload",
        "key": "C"
      },
      {
        "label": "Central Program User",
        "key": "D"
      }
    ],
    "answer": "A",
    "explanation": "CPU stands for Central Processing Unit, the main processor that executes instructions."
  },
  {
    "id": "q22",
    "topic": "Technology",
    "difficulty": "Beginner",
    "question": "Which number system uses only 0 and 1?",
    "options": [
      {
        "label": "Decimal",
        "key": "A"
      },
      {
        "label": "Octal",
        "key": "B"
      },
      {
        "label": "Binary",
        "key": "C"
      },
      {
        "label": "Hexadecimal",
        "key": "D"
      }
    ],
    "answer": "C",
    "explanation": "The binary number system is base two and uses the digits 0 and 1."
  },
  {
    "id": "q23",
    "topic": "Technology",
    "difficulty": "Intermediate",
    "question": "What does URL identify?",
    "options": [
      {
        "label": "A computer's physical weight",
        "key": "A"
      },
      {
        "label": "The address of a resource on a network",
        "key": "B"
      },
      {
        "label": "A type of processor",
        "key": "C"
      },
      {
        "label": "A programming language",
        "key": "D"
      }
    ],
    "answer": "B",
    "explanation": "A Uniform Resource Locator specifies the location of a resource and how it can be accessed."
  },
  {
    "id": "q24",
    "topic": "Technology",
    "difficulty": "Intermediate",
    "question": "Which technology allows a computer to learn patterns from data?",
    "options": [
      {
        "label": "Machine learning",
        "key": "A"
      },
      {
        "label": "Defragmentation",
        "key": "B"
      },
      {
        "label": "File compression",
        "key": "C"
      },
      {
        "label": "Screen mirroring",
        "key": "D"
      }
    ],
    "answer": "A",
    "explanation": "Machine learning uses algorithms that identify patterns in data to make predictions or decisions."
  },
  {
    "id": "q25",
    "topic": "Technology",
    "difficulty": "Advanced",
    "question": "In public-key cryptography, which key is normally shared openly to allow others to encrypt a message to its owner?",
    "options": [
      {
        "label": "Private key",
        "key": "A"
      },
      {
        "label": "Session password",
        "key": "B"
      },
      {
        "label": "Public key",
        "key": "C"
      },
      {
        "label": "Recovery phrase",
        "key": "D"
      }
    ],
    "answer": "C",
    "explanation": "The public key can be shared; the corresponding private key is kept secret and is used to decrypt messages in the usual public-key encryption scheme."
  },
  {
    "id": "q26",
    "topic": "Environment",
    "difficulty": "Beginner",
    "question": "Which gas do plants absorb from the atmosphere for photosynthesis?",
    "options": [
      {
        "label": "Oxygen",
        "key": "A"
      },
      {
        "label": "Carbon dioxide",
        "key": "B"
      },
      {
        "label": "Nitrogen",
        "key": "C"
      },
      {
        "label": "Hydrogen",
        "key": "D"
      }
    ],
    "answer": "B",
    "explanation": "Plants use carbon dioxide, water and light energy to produce sugars during photosynthesis, releasing oxygen."
  },
  {
    "id": "q27",
    "topic": "Environment",
    "difficulty": "Beginner",
    "question": "Which of these is a renewable energy source?",
    "options": [
      {
        "label": "Coal",
        "key": "A"
      },
      {
        "label": "Natural gas",
        "key": "B"
      },
      {
        "label": "Solar energy",
        "key": "C"
      },
      {
        "label": "Petroleum",
        "key": "D"
      }
    ],
    "answer": "C",
    "explanation": "Solar energy is replenished naturally by sunlight, unlike finite fossil fuels."
  },
  {
    "id": "q28",
    "topic": "Environment",
    "difficulty": "Intermediate",
    "question": "What is biodiversity?",
    "options": [
      {
        "label": "The variety of life at different levels",
        "key": "A"
      },
      {
        "label": "The amount of rainfall in a region",
        "key": "B"
      },
      {
        "label": "The age of a rock",
        "key": "C"
      },
      {
        "label": "The speed of ocean currents",
        "key": "D"
      }
    ],
    "answer": "A",
    "explanation": "Biodiversity describes the variety of living organisms, including diversity within species, between species and of ecosystems."
  },
  {
    "id": "q29",
    "topic": "Environment",
    "difficulty": "Intermediate",
    "question": "Which layer of the atmosphere contains most of the ozone layer?",
    "options": [
      {
        "label": "Troposphere",
        "key": "A"
      },
      {
        "label": "Stratosphere",
        "key": "B"
      },
      {
        "label": "Mesosphere",
        "key": "C"
      },
      {
        "label": "Thermosphere",
        "key": "D"
      }
    ],
    "answer": "B",
    "explanation": "Most atmospheric ozone is concentrated in the stratosphere, where it absorbs much of the Sun's harmful ultraviolet radiation."
  },
  {
    "id": "q30",
    "topic": "Environment",
    "difficulty": "Advanced",
    "question": "What is the main purpose of a wildlife corridor?",
    "options": [
      {
        "label": "Increase urban traffic",
        "key": "A"
      },
      {
        "label": "Connect separated habitats for animal movement",
        "key": "B"
      },
      {
        "label": "Prevent all natural fires",
        "key": "C"
      },
      {
        "label": "Replace native ecosystems with crops",
        "key": "D"
      }
    ],
    "answer": "B",
    "explanation": "Wildlife corridors connect habitat patches, helping animals move, find resources and maintain gene flow between populations."
  }
];

(() => {
"use strict";
const $ = s => document.querySelector(s);
const topicSelect=$("#topic-select"),difficultySelect=$("#difficulty-select"),countSelect=$("#count-select");
const setup=$("#setup-panel"),quiz=$("#quiz-panel"),result=$("#result-panel"),review=$("#review-panel");
let questions=[],index=0,score=0,locked=false,history=[];
const topics=[...new Set(QUESTION_BANK.map(q=>q.topic))].sort();
const shuffle=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;};
function available(){return QUESTION_BANK.filter(q=>(topicSelect.value==="all"||q.topic===topicSelect.value)&&(difficultySelect.value==="all"||q.difficulty===difficultySelect.value));}
function refresh(){
 const n=available().length;$("#available-count").textContent=`${n} question${n===1?"":"s"} available for this selection`;
 $("#start-btn").disabled=n===0;$("#bank-count").textContent=QUESTION_BANK.length;
 document.querySelectorAll(".topic-chip").forEach(b=>b.classList.toggle("active",b.dataset.topic===topicSelect.value));
}
function start(){
 const pool=shuffle(available());const requested=Number(countSelect.value);
 questions=pool.slice(0,Math.min(requested,pool.length));index=0;score=0;history=[];locked=false;
 setup.hidden=true;result.hidden=true;review.hidden=true;quiz.hidden=false;renderQuestion();
}
function renderQuestion(){
 const q=questions[index];locked=false;
 $("#question-position").textContent=`QUESTION ${index+1} OF ${questions.length}`;
 $("#score-live").textContent=`Score: ${score}`;
 $("#progress-fill").style.width=`${(index/questions.length)*100}%`;
 $("#question-topic").textContent=q.topic;$("#question-level").textContent=q.difficulty;
 $("#question-text").textContent=q.question;
 $("#feedback-panel").hidden=true;$("#feedback-panel").classList.remove("incorrect-feedback");
 $("#next-btn").disabled=true;$("#next-btn").textContent=index===questions.length-1?"See results →":"Next question →";
 $("#answer-options").innerHTML=q.options.map(o=>`<button class="answer-option" type="button" data-key="${o.key}"><span class="option-key">${o.key}</span><span>${o.label}</span></button>`).join("");
 document.querySelectorAll(".answer-option").forEach(b=>b.addEventListener("click",()=>choose(b.dataset.key)));
}
function choose(key){
 if(locked)return;locked=true;
 const q=questions[index],correct=key===q.answer;
 if(correct)score++;
 history.push({question:q,selected:key,correct});
 document.querySelectorAll(".answer-option").forEach(b=>{
  b.disabled=true;if(b.dataset.key===q.answer)b.classList.add("correct");
  else if(b.dataset.key===key)b.classList.add("incorrect");
 });
 const panel=$("#feedback-panel");panel.hidden=false;panel.classList.toggle("incorrect-feedback",!correct);
 $("#feedback-title").textContent=correct?"Excellent! That's correct.":"Not quite—keep exploring!";
 $("#feedback-text").textContent=q.explanation;
 $("#score-live").textContent=`Score: ${score}`;$("#next-btn").disabled=false;
}
function finish(){
 quiz.hidden=true;result.hidden=false;review.hidden=true;
 const total=questions.length,wrong=total-score,pct=Math.round(score/total*100);
 $("#final-score").textContent=`${score}/${total}`;$("#score-percent").textContent=`${pct}%`;
 $("#correct-total").textContent=score;$("#wrong-total").textContent=wrong;$("#result-accuracy").textContent=`${pct}%`;
 let title,message,symbol;
 if(pct===100){title="Outstanding science mind!";message="A perfect score. Your curiosity and knowledge are working brilliantly.";symbol="✦";}
 else if(pct>=70){title="Great scientific thinking!";message="You have a strong grasp of these topics. Review the explanations and keep going.";symbol="★";}
 else if(pct>=40){title="Good effort—keep exploring!";message="Every attempt builds understanding. Revisit the explanations and try another round.";symbol="⚛";}
 else{title="Your discovery journey starts here.";message="Science is learned one question at a time. Explore the explanations and give it another try.";symbol="✧";}
 $("#result-title").textContent=title;$("#result-message").textContent=message;$("#result-symbol").textContent=symbol;
}
function showReview(){
 $("#review-list").innerHTML=history.map((h,i)=>{const chosen=h.question.options.find(o=>o.key===h.selected),answer=h.question.options.find(o=>o.key===h.question.answer);
 return `<article class="review-item"><h3>${i+1}. ${h.question.question}</h3><p class="${h.correct?"review-correct":"review-wrong"}">Your answer: ${chosen.label} ${h.correct?"✓":"✕"}</p>${h.correct?"":`<p class="review-correct">Correct answer: ${answer.label}</p>`}<p>${h.question.explanation}</p></article>`;}).join("");
 result.hidden=true;review.hidden=false;
}
function backToResults(){review.hidden=true;result.hidden=false;}
function exitQuiz(){quiz.hidden=true;setup.hidden=false;refresh();}
topics.forEach(t=>{const o=document.createElement("option");o.value=t;o.textContent=t;topicSelect.append(o);});
topics.forEach(t=>{const b=document.createElement("button");b.type="button";b.className="topic-chip";b.dataset.topic=t;b.textContent=t;b.addEventListener("click",()=>{topicSelect.value=topicSelect.value===t?"all":t;refresh();});$("#topic-chips").append(b);});
topicSelect.addEventListener("change",refresh);difficultySelect.addEventListener("change",refresh);
$("#start-btn").addEventListener("click",start);$("#next-btn").addEventListener("click",()=>{if(!locked)return;if(index<questions.length-1){index++;renderQuestion();}else finish();});
$("#quit-btn").addEventListener("click",exitQuiz);$("#again-btn").addEventListener("click",exitQuiz);
$("#review-btn").addEventListener("click",showReview);$("#close-review").addEventListener("click",backToResults);
$("#year").textContent=new Date().getFullYear();refresh();
})();