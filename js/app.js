(function () {
  const screens = {
    topics: document.getElementById("screen-topics"),
    setup: document.getElementById("screen-setup"),
    typing: document.getElementById("screen-typing"),
    result: document.getElementById("screen-result"),
  };

  function showScreen(name) {
    Object.values(screens).forEach((s) => s.classList.remove("active"));
    screens[name].classList.add("active");
  }

  // ---------- State ----------
  let currentTopic = null;
  let timerMode = "timed"; // "timed" | "free"
  let durationSeconds = 120;
  let timeLeft = 0;
  let elapsedDisplaySeconds = 0;
  let timerId = null;
  let startedAt = null;
  let finished = false;
  let cumulativeTypos = 0;
  let totalKeystrokes = 0;
  let previousValueLength = 0;
  let charSpans = [];
  let feedbackTypeInterval = null;

  // ---------- Screen 1: topic grid ----------
  const topicGrid = document.getElementById("topicGrid");

  function renderTopicGrid() {
    topicGrid.innerHTML = "";
    TOPICS.forEach((topic) => {
      const wordCount = topic.text.trim().split(/\s+/).length;
      const card = document.createElement("button");
      card.className = "topic-card";
      card.innerHTML = `
        <span class="word-count-badge">${wordCount} words</span>
        <span class="topic-category">${topic.category}</span>
        <h3>${topic.title}</h3>
        <p>${topic.text.slice(0, 90)}&hellip;</p>
      `;
      card.addEventListener("click", () => openSetup(topic));
      topicGrid.appendChild(card);
    });
  }

  // ---------- Screen 2: setup ----------
  const setupTitle = document.getElementById("setupTitle");
  const setupPreview = document.getElementById("setupPreview");
  const presetRow = document.getElementById("presetRow");
  const customMinutes = document.getElementById("customMinutes");
  const freeModeBtn = document.getElementById("freeModeBtn");
  const startTestBtn = document.getElementById("startTestBtn");
  const backToTopics = document.getElementById("backToTopics");

  function openSetup(topic) {
    currentTopic = topic;
    setupTitle.textContent = topic.title;
    setupPreview.textContent = topic.text;

    // Reset the time picker to its default (2 min, timed) each time a new topic opens.
    timerMode = "timed";
    freeModeBtn.classList.remove("active");
    presetRow.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
    presetRow.querySelector('[data-min="2"]').classList.add("active");
    customMinutes.value = 2;

    showScreen("setup");
  }

  presetRow.addEventListener("click", (e) => {
    const btn = e.target.closest(".preset-btn");
    if (!btn) return;
    timerMode = "timed";
    freeModeBtn.classList.remove("active");
    presetRow.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    customMinutes.value = btn.dataset.min;
  });

  customMinutes.addEventListener("input", () => {
    timerMode = "timed";
    freeModeBtn.classList.remove("active");
    presetRow.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
  });

  freeModeBtn.addEventListener("click", () => {
    timerMode = "free";
    presetRow.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
    freeModeBtn.classList.add("active");
  });

  backToTopics.addEventListener("click", () => showScreen("topics"));

  startTestBtn.addEventListener("click", () => {
    if (timerMode === "timed") {
      const minutes = parseFloat(customMinutes.value) || 2;
      durationSeconds = Math.max(5, Math.round(minutes * 60));
    }
    beginTypingTest();
  });

  // ---------- Screen 3: typing test ----------
  const textDisplay = document.getElementById("textDisplay");
  const hiddenInput = document.getElementById("hiddenInput");
  const typeBox = document.getElementById("typeBox");
  const typeHint = document.getElementById("typeHint");
  const statTime = document.getElementById("statTime");
  const statTimeLabel = document.getElementById("statTimeLabel");
  const statWpm = document.getElementById("statWpm");
  const statAccuracy = document.getElementById("statAccuracy");
  const statErrors = document.getElementById("statErrors");
  const progressFill = document.getElementById("progressFill");
  const quitTestBtn = document.getElementById("quitTestBtn");

  function buildTextDisplay(text) {
    textDisplay.innerHTML = "";
    charSpans = [];
    [...text].forEach((ch) => {
      const span = document.createElement("span");
      span.textContent = ch;
      span.className = "ch-pending";
      textDisplay.appendChild(span);
      charSpans.push(span);
    });
    if (charSpans.length) charSpans[0].classList.add("ch-current");
  }

  function beginTypingTest() {
    finished = false;
    startedAt = null;
    timeLeft = durationSeconds;
    elapsedDisplaySeconds = 0;
    cumulativeTypos = 0;
    totalKeystrokes = 0;
    previousValueLength = 0;
    hiddenInput.value = "";
    typeHint.textContent = "Click the text above and start typing to begin.";

    if (timerMode === "free") {
      statTimeLabel.textContent = "time elapsed";
      statTime.textContent = formatTime(0);
    } else {
      statTimeLabel.textContent = "time left";
      statTime.textContent = formatTime(timeLeft);
    }

    statWpm.textContent = "0";
    statAccuracy.textContent = "100%";
    statErrors.textContent = "0";
    progressFill.style.width = "0%";

    buildTextDisplay(currentTopic.text);
    showScreen("typing");

    clearInterval(timerId);
    timerId = null;

    typeBox.onclick = () => hiddenInput.focus();
    setTimeout(() => hiddenInput.focus(), 50);
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function startTimerIfNeeded() {
    if (timerId) return;
    startedAt = Date.now();
    timerId = setInterval(() => {
      if (timerMode === "free") {
        elapsedDisplaySeconds += 1;
        statTime.textContent = formatTime(elapsedDisplaySeconds);
      } else {
        timeLeft -= 1;
        statTime.textContent = formatTime(Math.max(0, timeLeft));
        if (timeLeft <= 0) {
          finishTest();
        }
      }
    }, 1000);
  }

  hiddenInput.addEventListener("input", () => {
    if (finished) return;
    const target = currentTopic.text;
    const typed = hiddenInput.value;

    // Prevent typing past the end of the text
    if (typed.length > target.length) {
      hiddenInput.value = typed.slice(0, target.length);
    }
    const value = hiddenInput.value;

    if (value.length > 0 && !startedAt) startTimerIfNeeded();

    // Count every newly typed character as a keystroke (not on backspace),
    // and flag it as a typo if it didn't match the target at that position.
    // These totals include mistakes later fixed with backspace, so accuracy
    // reflects everything typed, not just the final corrected result.
    if (value.length > previousValueLength) {
      for (let i = previousValueLength; i < value.length; i++) {
        totalKeystrokes += 1;
        if (value[i] !== target[i]) cumulativeTypos += 1;
      }
    }
    previousValueLength = value.length;

    let correctCount = 0;
    for (let i = 0; i < charSpans.length; i++) {
      const span = charSpans[i];
      span.classList.remove("ch-correct", "ch-incorrect", "ch-pending", "ch-current");
      if (i < value.length) {
        if (value[i] === target[i]) {
          span.classList.add("ch-correct");
          correctCount++;
        } else {
          span.classList.add("ch-incorrect");
        }
      } else {
        span.classList.add("ch-pending");
      }
    }
    if (value.length < charSpans.length) {
      charSpans[value.length].classList.add("ch-current");
      charSpans[value.length].scrollIntoView({ block: "nearest", inline: "nearest" });
    }

    const elapsedMin = startedAt ? (Date.now() - startedAt) / 60000 : 0;
    const liveWpm = elapsedMin > 0 ? Math.round((correctCount / 5) / elapsedMin) : 0;
    const accuracy = totalKeystrokes > 0
      ? Math.round(((totalKeystrokes - cumulativeTypos) / totalKeystrokes) * 100)
      : 100;

    statWpm.textContent = liveWpm;
    statAccuracy.textContent = `${accuracy}%`;
    statErrors.textContent = cumulativeTypos;
    progressFill.style.width = `${Math.round((value.length / target.length) * 100)}%`;

    if (value.length >= target.length) {
      finishTest();
    }
  });

  quitTestBtn.addEventListener("click", () => {
    clearInterval(timerId);
    timerId = null;
    showScreen("topics");
  });

  // ---------- Screen 4: results ----------
  const resultTopic = document.getElementById("resultTopic");
  const resultWpm = document.getElementById("resultWpm");
  const resultAccuracy = document.getElementById("resultAccuracy");
  const resultTypos = document.getElementById("resultTypos");
  const resultTime = document.getElementById("resultTime");
  const resultFeedback = document.getElementById("resultFeedback");
  const retryBtn = document.getElementById("retryBtn");
  const newTopicBtn = document.getElementById("newTopicBtn");

  function finishTest() {
    if (finished) return;
    finished = true;
    clearInterval(timerId);
    timerId = null;

    const target = currentTopic.text;
    const value = hiddenInput.value;
    const elapsedSeconds = startedAt ? Math.max(1, (Date.now() - startedAt) / 1000) : durationSeconds;
    const elapsedMin = elapsedSeconds / 60;

    let correctCount = 0;
    for (let i = 0; i < value.length; i++) {
      if (value[i] === target[i]) correctCount++;
    }

    const wpm = Math.max(0, Math.round((correctCount / 5) / elapsedMin));
    const accuracy = totalKeystrokes > 0
      ? Math.round(((totalKeystrokes - cumulativeTypos) / totalKeystrokes) * 100)
      : 0;

    resultTopic.textContent = currentTopic.title;
    resultWpm.textContent = wpm;
    resultAccuracy.textContent = `${accuracy}%`;
    resultTypos.textContent = cumulativeTypos;
    resultTime.textContent = `${Math.round(elapsedSeconds)}s`;
    streamFeedback(buildFeedback(wpm, accuracy, cumulativeTypos, value.length, target.length, timerMode));

    showScreen("result");
  }

  // Reveals the feedback text one word at a time, like a streaming chat reply,
  // with a blinking cursor while it's still "typing".
  function streamFeedback(text) {
    clearInterval(feedbackTypeInterval);
    const words = text.split(" ");
    let i = 0;
    resultFeedback.textContent = "";
    resultFeedback.classList.add("is-streaming");
    feedbackTypeInterval = setInterval(() => {
      resultFeedback.textContent += (i === 0 ? "" : " ") + words[i];
      i += 1;
      if (i >= words.length) {
        clearInterval(feedbackTypeInterval);
        feedbackTypeInterval = null;
        resultFeedback.classList.remove("is-streaming");
      }
    }, 70);
  }

  const COMPLIMENTS = [
    "Well done, Xora!",
    "Great job!",
    "Nice work!",
    "Awesome effort!",
    "You're on a roll!",
    "Impressive typing!",
    "Way to go!",
    "Fantastic focus!",
  ];

  function buildFeedback(wpm, accuracy, typos, typedLen, targetLen, mode) {
    const finishedAll = typedLen >= targetLen;
    const compliment = COMPLIMENTS[Math.floor(Math.random() * COMPLIMENTS.length)];
    let speed;
    if (wpm >= 60) speed = "That's a very fast typing speed!";
    else if (wpm >= 40) speed = "That's a solid, above-average typing speed.";
    else if (wpm >= 20) speed = "A steady pace — keep practicing to build more speed.";
    else speed = "A good start — slow and careful. Speed will come with practice.";

    let acc;
    if (accuracy >= 98) acc = "Your accuracy was excellent.";
    else if (accuracy >= 90) acc = "Your accuracy was good, with a few slips.";
    else acc = "Try to slow down slightly to cut down on mistakes.";

    const typoNote = typos === 0
      ? "You made no typos at all."
      : `You made ${typos} typo${typos === 1 ? "" : "s"} along the way.`;

    let doneNote;
    if (mode === "free") {
      doneNote = "You finished the whole passage, typing at your own pace!";
    } else if (finishedAll) {
      doneNote = "You finished the whole passage before time ran out!";
    } else {
      doneNote = "Time ran out before you finished the passage — that's okay, try again to beat it.";
    }

    return `${compliment} ${speed} ${acc} ${typoNote} ${doneNote} 🩷`;
  }

  retryBtn.addEventListener("click", () => beginTypingTest());
  newTopicBtn.addEventListener("click", () => showScreen("topics"));

  // ---------- Init ----------
  renderTopicGrid();
  showScreen("topics");
})();
