// Personaliza aquí el número y el texto del mensaje de WhatsApp.
const WHATSAPP_NUMBER = "51929332717";
const WHATSAPP_MESSAGE = "Hola ❤️. Ya vi tu sorpresa y me gustaría que podamos hablar. Gracias por darme esta oportunidad. 🌷";

// Aparición suave de las secciones.
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Pétalos ligeros (se desactivan si el dispositivo solicita menos movimiento).
const petalLayer = document.getElementById("petalLayer");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function addPetal() {
  if (reducedMotion || !petalLayer) return;
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = Math.random() > 0.5 ? "✿" : "♡";
  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.fontSize = `${12 + Math.random() * 13}px`;
  petal.style.animationDuration = `${9 + Math.random() * 8}s`;
  petalLayer.appendChild(petal);
  window.setTimeout(() => petal.remove(), 18000);
}
if (!reducedMotion) window.setInterval(addPetal, 1400);

// Música: el navegador requiere que la visitante pulse el botón.
const music = document.getElementById("music");
const musicToggle = document.getElementById("musicToggle");
let playing = false;

musicToggle.addEventListener("click", async () => {
  if (!music.querySelector("source").getAttribute("src") ||
      music.querySelector("source").getAttribute("src") === "") {
    musicToggle.innerHTML = "♫ <span>Agrega musica.mp3</span>";
    return;
  }
  if (!playing) {
    try {
      await music.play();
      playing = true;
      musicToggle.innerHTML = "♫ <span>Pausar</span>";
    } catch {
      musicToggle.innerHTML = "♫ <span>No disponible</span>";
    }
  } else {
    music.pause();
    playing = false;
    musicToggle.innerHTML = "♫ <span>Música</span>";
  }
});

// Carta secreta.
const modal = document.getElementById("letterModal");
document.getElementById("openLetter").addEventListener("click", () => {
  modal.classList.add("show");
});
function closeModal() { modal.classList.remove("show"); }
document.getElementById("closeLetter").addEventListener("click", closeModal);
modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

// Cuestionario.
const questions = [
  {
    title: "¿Te gustaría que pudiéramos hablar con calma?",
    answers: ["Sí, me gustaría", "Tal vez, poco a poco", "Necesito tiempo"],
    replies: [
      "Me gustaría mucho poder escucharte y conversar contigo. 🤍",
      "Está bien, podemos ir poco a poco. No hay prisa. 🌷",
      "Lo entiendo y respeto tu tiempo. Gracias por ser sincera. 🤍"
    ]
  },
  {
    title: "¿Te gustaría sentir que puedes contarme tus cosas?",
    answers: ["Sí, me gustaría", "Poco a poco", "Todavía no"],
    replies: [
      "Quiero escucharte y estar presente, sin juzgarte. 💗",
      "La confianza se construye con tiempo y acciones. 🌸",
      "Lo respeto. No tienes que contarme nada antes de sentirte preparada."
    ]
  },
  {
    title: "¿Me permitirías demostrarte que puedo hacerlo mejor?",
    answers: ["Sí, me gustaría darte la oportunidad", "Quizá más adelante", "Todavía no estoy segura"],
    replies: [
      "Gracias por considerar esa oportunidad. Quiero valorarla con hechos. ❤️",
      "Lo entiendo. Respetaré tu ritmo y tus decisiones. 🌷",
      "Está bien no tener una respuesta ahora. No quiero presionarte. 🤍"
    ]
  }
];

let current = 0;
const chosen = {};
const questionNumber = document.getElementById("questionNumber");
const progressBar = document.getElementById("progressBar");
const questionContent = document.getElementById("questionContent");
const feedback = document.getElementById("questionFeedback");
const previous = document.getElementById("previousQuestion");
const next = document.getElementById("nextQuestion");

function renderQuestion() {
  const q = questions[current];
  questionNumber.textContent = `PREGUNTA ${current + 1} DE ${questions.length}`;
  progressBar.style.width = `${((current + 1) / questions.length) * 100}%`;
  questionContent.innerHTML = `
    <h3>${q.title}</h3>
    <div class="answers">
      ${q.answers.map((answer, i) => `
        <button class="answer ${chosen[current] === i ? "selected" : ""}" data-index="${i}">
          ${answer}
        </button>
      `).join("")}
    </div>
  `;
  questionContent.querySelectorAll(".answer").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);
      chosen[current] = index;
      questionContent.querySelectorAll(".answer").forEach(b => b.classList.remove("selected"));
      button.classList.add("selected");
      feedback.textContent = q.replies[index];
      next.disabled = false;
    });
  });
  previous.disabled = current === 0;
  next.disabled = chosen[current] === undefined;
  next.textContent = current === questions.length - 1 ? "Terminar preguntas" : "Siguiente →";
  feedback.textContent = chosen[current] === undefined
    ? "Elige lo que realmente sientas. 🤍"
    : q.replies[chosen[current]];
}

next.addEventListener("click", () => {
  if (chosen[current] === undefined) return;
  if (current < questions.length - 1) {
    current++;
    renderQuestion();
  } else {
    questionNumber.textContent = "PREGUNTAS COMPLETADAS";
    progressBar.style.width = "100%";
    questionContent.innerHTML = `
      <h3>Gracias por responder, Mae. 🌷</h3>
      <p style="text-align:center;color:#887780">Valoro que hayas compartido lo que sientes. No tienes que decidir nada más ahora.</p>
    `;
    feedback.textContent = "Tus sentimientos y tu tiempo merecen respeto. 🤍";
    previous.hidden = true;
    next.hidden = true;
  }
});
previous.addEventListener("click", () => {
  if (current > 0) {
    current--;
    renderQuestion();
  }
});
renderQuestion();

// Respuesta final. WhatsApp se abre con un texto preparado; Mae decide si enviarlo.
document.getElementById("whatsappButton").addEventListener("click", () => {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  document.getElementById("finalFeedback").textContent =
    "Se abrirá WhatsApp con un mensaje preparado. Puedes revisarlo y decidir si enviarlo. ❤️";
  window.open(url, "_blank", "noopener,noreferrer");
});

document.getElementById("timeButton").addEventListener("click", () => {
  document.getElementById("finalFeedback").textContent =
    "Lo entiendo, Mae. Tómate el tiempo que necesites. No tienes que responderme ahora. 🤍";
});
