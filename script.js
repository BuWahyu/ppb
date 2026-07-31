/* =========================================================
   Pemetaan Profil Pola Pikir Bertumbuh
   Kerangka: Implicit Theories of Intelligence (Dweck)
   10 pernyataan "fixed" (skor dibalik) + 10 "growth" (skor langsung)
   Skala tiap soal: 0-3  ->  total 0-60
========================================================= */

const QUESTIONS = [
  {
    id: 1,
    type: "fixed",
    text: "Kemampuan Anda adalah sesuatu yang sangat mendasar yang tidak banyak dapat Anda ubah lagi.",
  },
  {
    id: 2,
    type: "growth",
    text: "Tidak peduli seberapapun tingkat kemampuan Anda saat ini, Anda bisa mengubahnya walaupun sedikit.",
  },
  {
    id: 3,
    type: "growth",
    text: "Anda akan selalu dapat mengubah kemampuan Anda.",
  },
  {
    id: 4,
    type: "fixed",
    text: "Anda adalah seseorang yang unik, tidak banyak yang dapat dilakukan untuk mengubahnya.",
  },
  {
    id: 5,
    type: "growth",
    text: "Anda akan selalu dapat mengubah diri Anda sendiri.",
  },
  {
    id: 6,
    type: "growth",
    text: "Kemampuan dalam bidang seni dan musik dapat dipelajari oleh siapapun.",
  },
  {
    id: 7,
    type: "fixed",
    text: "Hanya sedikit orang yang benar-benar mahir dalam olahraga, Anda harus membawa bakat ini sejak lahir.",
  },
  {
    id: 8,
    type: "fixed",
    text: "Matematika lebih mudah dipelajari oleh pria atau seseorang yang berada dalam lingkungan yang menyukainya.",
  },
  {
    id: 9,
    type: "growth",
    text: "Makin keras Anda mengerjakan sesuatu makin mahir Anda dalam hal ini.",
  },
  {
    id: 10,
    type: "growth",
    text: "Tidak peduli tipe apapun Anda saat ini, Anda akan selalu dapat mengubahnya.",
  },
  {
    id: 11,
    type: "fixed",
    text: "Mencoba sesuatu yang baru akan sangat menyulitkan Anda sehingga Anda ingin menghindarinya.",
  },
  {
    id: 12,
    type: "fixed",
    text: "Sebagian orang baik dan pintar, sebagian lagi tidak. Tidak banyak yang dapat berubah.",
  },
  {
    id: 13,
    type: "growth",
    text: "Saya sangat menghargai kritik dan saran dari siapapun juga terkait dengan kinerja saya saat ini.",
  },
  {
    id: 14,
    type: "fixed",
    text: "Saya kurang senang bila ada kritik dan saran dari orang lain.",
  },
  {
    id: 15,
    type: "growth",
    text: "Semua orang yang tidak memiliki hambatan kognitif memiliki kemampuan yang sama dalam belajar.",
  },
  {
    id: 16,
    type: "fixed",
    text: "Anda bisa mempelajari sesuatu yang baru, tapi Anda tidak bisa mengubah kemampuan Anda.",
  },
  {
    id: 17,
    type: "fixed",
    text: "Anda dapat melakukan sesuatu secara berbeda, tapi sebenarnya Anda tetap tidak dapat mengubah kemampuan Anda.",
  },
  {
    id: 18,
    type: "growth",
    text: "Semua orang pada dasarnya baik, tapi kadang-kadang membuat keputusan yang salah.",
  },
  {
    id: 19,
    type: "growth",
    text: "Alasan terpenting mengapa Anda melakukan pekerjaan Anda adalah keinginan untuk mempelajari sesuatu yang baru.",
  },
  {
    id: 20,
    type: "fixed",
    text: "Orang yang benar-benar cerdas, tidak perlu bekerja keras.",
  },
];

const OPTIONS = [
  "Sangat Setuju",
  "Setuju",
  "Tidak Setuju",
  "Sangat Tidak Setuju",
];

// growth item: Sangat Setuju=3 ... Sangat Tidak Setuju=0
// fixed item : Sangat Setuju=0 ... Sangat Tidak Setuju=3 (dibalik)
function scoreFor(type, optionIndex) {
  const growthScale = [3, 2, 1, 0];
  const fixedScale = [0, 1, 2, 3];
  return type === "growth" ? growthScale[optionIndex] : fixedScale[optionIndex];
}

const CATEGORIES = [
  {
    code: "F",
    min: 0,
    max: 20,
    label: "Fixed Mindset",
    color: "#D8492E",
    desc: "Anda cenderung meyakini kemampuan sebagai sesuatu yang menetap. Mencoba melihat kegagalan sebagai bagian dari proses belajar bisa jadi langkah awal yang baik.",
  },
  {
    code: "FG",
    min: 21,
    max: 33,
    label: "Fixed-Growth (condong Fixed)",
    color: "#E0973F",
    desc: "Anda memiliki campuran keyakinan, namun masih condong percaya kemampuan sulit diubah. Latih diri mengambil tantangan baru secara bertahap.",
  },
  {
    code: "GF",
    min: 34,
    max: 44,
    label: "Growth-Fixed (condong Growth)",
    color: "#3E9C6A",
    desc: "Anda sudah cukup percaya bahwa kemampuan bisa berkembang lewat usaha, meski di beberapa area masih ragu. Terus perkuat kebiasaan belajar Anda.",
  },
  {
    code: "G",
    min: 45,
    max: 60,
    label: "Growth Mindset",
    color: "#1F7A5C",
    desc: "Anda meyakini kemampuan dapat terus tumbuh lewat usaha, strategi, dan masukan orang lain. Pertahankan sikap terbuka terhadap tantangan ini.",
  },
];

function getCategory(score) {
  return (
    CATEGORIES.find((c) => score >= c.min && score <= c.max) || CATEGORIES[0]
  );
}

/* ---------------- State ---------------- */
const PER_PAGE = 4;
const TOTAL_PAGES = Math.ceil(QUESTIONS.length / PER_PAGE);

const state = {
  nama: "",
  instansi: "",
  answers: {}, // { questionId: optionIndex }
  page: 0,
  timerId: null,
  secondsLeft: 20 * 60,
};

/* ---------------- Elements ---------------- */
const viewIntro = document.getElementById("view-intro");
const viewAssessment = document.getElementById("view-assessment");
const viewResult = document.getElementById("view-result");

const inputNama = document.getElementById("input-nama");
const inputInstansi = document.getElementById("input-instansi");
const introError = document.getElementById("intro-error");
const btnStart = document.getElementById("btn-start");

const questionList = document.getElementById("question-list");
const stepLabel = document.getElementById("step-label");
const answeredLabel = document.getElementById("answered-label");
const progressBar = document.getElementById("progress-bar");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const btnNextLabel = document.getElementById("btn-next-label");

const appTimer = document.getElementById("app-timer");
const timerValue = document.getElementById("timer-value");

/* ---------------- Intro ---------------- */
btnStart.addEventListener("click", () => {
  const nama = inputNama.value.trim();
  const instansi = inputInstansi.value.trim();
  if (!nama || !instansi) {
    introError.classList.remove("hidden");
    return;
  }
  introError.classList.add("hidden");
  state.nama = nama;
  state.instansi = instansi;

  viewIntro.classList.add("hidden");
  viewAssessment.classList.remove("hidden");
  appTimer.classList.remove("hidden");
  appTimer.classList.add("is-visible", "flex");
  startTimer();
  renderPage();
});

/* ---------------- Timer ---------------- */
function startTimer() {
  updateTimerDisplay();
  state.timerId = setInterval(() => {
    state.secondsLeft--;
    if (state.secondsLeft <= 0) {
      clearInterval(state.timerId);
      state.secondsLeft = 0;
      updateTimerDisplay();
      finishAssessment();
      return;
    }
    updateTimerDisplay();
  }, 1000);
}
function updateTimerDisplay() {
  const m = Math.floor(state.secondsLeft / 60)
    .toString()
    .padStart(2, "0");
  const s = (state.secondsLeft % 60).toString().padStart(2, "0");
  timerValue.textContent = `${m}:${s}`;
  appTimer.classList.toggle("is-low", state.secondsLeft <= 120);
}

/* ---------------- Assessment rendering ---------------- */
function currentPageQuestions() {
  const start = state.page * PER_PAGE;
  return QUESTIONS.slice(start, start + PER_PAGE);
}

function renderPage() {
  questionList.innerHTML = "";
  currentPageQuestions().forEach((q) => {
    const card = document.createElement("div");
    card.className = "q-card";

    const idxLabel = document.createElement("p");
    idxLabel.className = "q-index";
    idxLabel.textContent = `SOAL ${String(q.id).padStart(2, "0")} / 20`;

    const text = document.createElement("p");
    text.className = "q-text";
    text.textContent = q.text;

    const grid = document.createElement("div");
    grid.className = "opt-grid";

    OPTIONS.forEach((label, optIndex) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opt-btn";
      btn.textContent = label;
      if (state.answers[q.id] === optIndex) btn.classList.add("is-selected");
      btn.addEventListener("click", () => {
        state.answers[q.id] = optIndex;
        // hanya perbarui tampilan tombol dalam grup soal ini, tanpa render ulang halaman
        Array.from(grid.children).forEach((b, i) => {
          b.classList.toggle("is-selected", i === optIndex);
        });
        updateProgress();
      });
      grid.appendChild(btn);
    });

    card.appendChild(idxLabel);
    card.appendChild(text);
    card.appendChild(grid);
    questionList.appendChild(card);
  });

  stepLabel.textContent = `Bagian ${state.page + 1} dari ${TOTAL_PAGES}`;
  btnPrev.disabled = state.page === 0;
  btnNextLabel.textContent =
    state.page === TOTAL_PAGES - 1 ? "Lihat Hasil" : "Lanjut";
  updateProgress();
}

function updateProgress() {
  const answeredCount = Object.keys(state.answers).length;
  answeredLabel.textContent = `${answeredCount} / ${QUESTIONS.length} terjawab`;
  progressBar.style.width = `${(answeredCount / QUESTIONS.length) * 100}%`;
}

function pageIsComplete() {
  return currentPageQuestions().every((q) => state.answers[q.id] !== undefined);
}

btnPrev.addEventListener("click", () => {
  if (state.page > 0) {
    state.page--;
    renderPage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

btnNext.addEventListener("click", () => {
  if (!pageIsComplete()) {
    questionList.classList.add("shake");
    setTimeout(() => questionList.classList.remove("shake"), 400);
    return;
  }
  if (state.page < TOTAL_PAGES - 1) {
    state.page++;
    renderPage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    finishAssessment();
  }
});

/* ---------------- Scoring & Result ---------------- */
function finishAssessment() {
  clearInterval(state.timerId);

  let growthTotal = 0;
  let fixedTotal = 0;
  QUESTIONS.forEach((q) => {
    const optIndex = state.answers[q.id];
    if (optIndex === undefined) return; // unanswered counts as 0
    const pts = scoreFor(q.type, optIndex);
    if (q.type === "growth") growthTotal += pts;
    else fixedTotal += pts;
  });

  const total = growthTotal + fixedTotal;
  const category = getCategory(total);

  document.getElementById("result-nama").textContent = state.nama;
  document.getElementById("result-instansi").textContent = state.instansi;
  document.getElementById("result-score").textContent = total;
  document.getElementById("score-growth").textContent = growthTotal;
  document.getElementById("score-fixed").textContent = fixedTotal;

  const badge = document.getElementById("result-badge");
  badge.textContent = `${category.code} — ${category.label}`;
  badge.style.background = category.color;

  document.getElementById("result-desc").textContent = category.desc;

  const marker = document.getElementById("spectrum-marker");
  const pct = Math.min(100, Math.max(0, (total / 60) * 100));
  requestAnimationFrame(() => {
    marker.style.left = `${pct}%`;
  });

  viewAssessment.classList.add("hidden");
  viewResult.classList.remove("hidden");
  appTimer.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------------- Result actions ---------------- */
document
  .getElementById("btn-print")
  .addEventListener("click", () => window.print());

document.getElementById("btn-restart").addEventListener("click", () => {
  state.answers = {};
  state.page = 0;
  state.secondsLeft = 20 * 60;
  inputNama.value = "";
  inputInstansi.value = "";
  document.getElementById("spectrum-marker").style.left = "0%";

  viewResult.classList.add("hidden");
  viewIntro.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});
