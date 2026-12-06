(() => {
  "use strict";

  const DATA = window.APP_DATA;
  const STORAGE_KEY = "for_dharshu_state_v1";

  const state = {
    currentScreen: "screen-pin",
    enteredPin: "",
    pinLocked: false,
    balloonsRevealed: [false, false, false],
    quizIndex: 0,
    quizResults: [],
    quizLocked: false,
    letterOpened: false,
    letterTimers: [],
    typingTimer: null,
    typingDone: false,
    fullLetterText: "",
    letterCharIndex: 0,
    volume: 0.85,
    isMuted: false
  };

  // ==================== DOM REFERENCES ====================
  const topBar = document.getElementById("top-bar");
  const restartBtn = document.getElementById("restart-btn");
  const finishRestartBtn = document.getElementById("finish-restart-btn");

  // Screen 1: PIN
  const pinTitle = document.getElementById("pin-title");
  const pinSubtitle = document.getElementById("pin-subtitle");
  const lockIconWrap = document.getElementById("lock-icon-wrap");
  const pinDotsWrap = document.getElementById("pin-dots");
  const pinDots = Array.from(pinDotsWrap.querySelectorAll(".pin-dot"));
  const pinError = document.getElementById("pin-error");
  const keypad = document.querySelector(".keypad");

  // Screen 2: Balloons
  const balloonSlots = Array.from(document.querySelectorAll(".balloon-slot"));
  const finalSentenceBox = document.getElementById("final-sentence-box");
  const balloonsNextBtn = document.getElementById("balloons-next-btn");

  // Screen 3: Quiz & Lightbox
  const quizProgressText = document.getElementById("quiz-progress-text");
  const quizProgressFill = document.getElementById("quiz-progress-fill");
  const quizBody = document.getElementById("quiz-body");
  const quizImageWrap = document.getElementById("quiz-image-wrap");
  const quizImage = document.getElementById("quiz-image");
  const quizQuestionText = document.getElementById("quiz-question-text");
  const quizOptions = document.getElementById("quiz-options");
  const imageLightbox = document.getElementById("image-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  // Screen 4: Result
  const scoreRingProgress = document.getElementById("score-ring-progress");
  const resultPercentage = document.getElementById("result-percentage");
  const resultMessage = document.getElementById("result-message");
  const statTotal = document.getElementById("stat-total");
  const statCorrect = document.getElementById("stat-correct");
  const statWrong = document.getElementById("stat-wrong");
  const statScore = document.getElementById("stat-score");
  const resultReviewList = document.getElementById("result-review-list");
  const resultNextBtn = document.getElementById("result-next-btn");

  // Screen 5: Letter
  const letterPrompt = document.getElementById("letter-prompt");
  const envelopeStage = document.getElementById("envelope-stage");
  const envelope3d = document.getElementById("envelope-3d");
  const sealParticles = document.getElementById("seal-particles");
  const tapHint = document.getElementById("tap-hint");
  const letterScroll = document.getElementById("letter-scroll");
  const letterTypedText = document.getElementById("letter-typed-text");
  const letterCursor = document.getElementById("letter-cursor");
  const skipTypingBtn = document.getElementById("skip-typing-btn");
  const letterNextBtn = document.getElementById("letter-next-btn");

  // Screen 6: Music
  const musicCard = document.querySelector(".music-card");
  const musicArtwork = document.getElementById("music-artwork");
  const musicTitle = document.getElementById("music-title");
  const musicArtist = document.getElementById("music-artist");
  const audioPlayer = document.getElementById("audio-player");
  const playPauseBtn = document.getElementById("play-pause-btn");
  const playIcon = document.getElementById("play-icon");
  const pauseIcon = document.getElementById("pause-icon");
  const replaySongBtn = document.getElementById("replay-song-btn");
  const musicSeek = document.getElementById("music-seek");
  const timeCurrent = document.getElementById("time-current");
  const timeTotal = document.getElementById("time-total");
  const muteBtn = document.getElementById("mute-btn");
  const volOnIcon = document.getElementById("vol-on-icon");
  const volOffIcon = document.getElementById("vol-off-icon");
  const volumeSlider = document.getElementById("volume-slider");

  // ==================== STORAGE HELPERS ====================
  function saveSettings() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          volume: state.volume,
          isMuted: state.isMuted,
          lastQuizResults: state.quizResults
        })
      );
    } catch (_) {
      // Ignore storage quota / private mode errors
    }
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (typeof parsed.volume === "number") {
        state.volume = Math.min(1, Math.max(0, parsed.volume));
      }
      if (typeof parsed.isMuted === "boolean") {
        state.isMuted = parsed.isMuted;
      }
    } catch (_) {
      // Ignore malformed storage
    }
  }

  // ==================== SCREEN / STATE MANAGER ====================
  function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach((el) => {
      el.classList.toggle("active", el.id === screenId);
    });
    state.currentScreen = screenId;
    topBar.classList.toggle("hidden", screenId === "screen-pin");
  }

  // ==================== BACKGROUND PARTICLES & HEARTS ====================
  function initBackgroundEffects() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const heartsContainer = document.getElementById("floating-hearts");
    const heartColors = ["#E85D9E", "#C13C7B", "#8ECDF4", "#B8E2FA", "#A51F62"];
    const heartCount = prefersReducedMotion ? 0 : 10;

    if (heartCount > 0) {
      const frag = document.createDocumentFragment();
      for (let i = 0; i < heartCount; i++) {
        const wrapper = document.createElement("div");
        wrapper.className = "bg-heart";
        const size = 14 + Math.random() * 16;
        const left = Math.random() * 100;
        const duration = 11 + Math.random() * 10;
        const delay = -Math.random() * duration;
        const drift = (Math.random() - 0.5) * 60;
        const rot = (Math.random() - 0.5) * 40;
        const color = heartColors[i % heartColors.length];

        wrapper.style.left = `${left}%`;
        wrapper.style.width = `${size}px`;
        wrapper.style.height = `${size}px`;
        wrapper.style.animationDuration = `${duration}s`;
        wrapper.style.animationDelay = `${delay}s`;
        wrapper.style.setProperty("--drift", `${drift}px`);
        wrapper.style.setProperty("--rot", `${rot}deg`);
        wrapper.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}"><path d="M12 21s-7.5-4.7-7.5-10.3C4.5 7.4 7 5 10 5c1.8 0 3.2 1 2 2.4C10.8 6 12.2 5 14 5c3 0 5.5 2.4 5.5 5.7C19.5 16.3 12 21 12 21z"/></svg>`;
        frag.appendChild(wrapper);
      }
      heartsContainer.appendChild(frag);
    }

    if (prefersReducedMotion) return;

    const canvas = document.getElementById("bg-canvas");
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let rafId = null;

    function resizeCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const particles = Array.from({ length: 20 }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.6,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -0.15 - Math.random() * 0.3,
      alpha: 0.3 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      color: idx % 3 === 0 ? "142, 205, 244" : "255, 214, 236"
    }));

    function animateParticles() {
      if (document.hidden) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.025;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const twinkle = p.alpha * (0.55 + 0.45 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${twinkle.toFixed(2)})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(animateParticles);
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && rafId === null) {
        rafId = requestAnimationFrame(animateParticles);
      }
    });

    rafId = requestAnimationFrame(animateParticles);
  }

  // ==================== SCREEN 1: PIN LOCK ====================
  function initPinScreen() {
    pinTitle.textContent = DATA.pin.title;
    pinSubtitle.textContent = DATA.pin.subtitle;
    updatePinDots();

    keypad.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn || state.pinLocked) return;

      if (btn.dataset.key !== undefined) {
        appendPinDigit(btn.dataset.key);
      } else if (btn.dataset.action === "backspace") {
        removePinDigit();
      } else if (btn.dataset.action === "submit") {
        validatePin();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (state.currentScreen !== "screen-pin" || state.pinLocked) return;
      if (/^[0-9]$/.test(e.key)) {
        appendPinDigit(e.key);
      } else if (e.key === "Backspace") {
        removePinDigit();
      } else if (e.key === "Enter") {
        validatePin();
      }
    });
  }

  function appendPinDigit(digit) {
    if (state.enteredPin.length >= DATA.pin.length) return;
    pinError.textContent = "";
    state.enteredPin += digit;
    updatePinDots();
  }

  function removePinDigit() {
    if (state.enteredPin.length === 0) return;
    pinError.textContent = "";
    state.enteredPin = state.enteredPin.slice(0, -1);
    updatePinDots();
  }

  function updatePinDots() {
    pinDots.forEach((dot, idx) => {
      dot.classList.toggle("filled", idx < state.enteredPin.length);
    });
  }

  function validatePin() {
    if (state.enteredPin.length < DATA.pin.length) {
      triggerPinError("Please enter all 4 digits");
      return;
    }

    if (state.enteredPin === DATA.pin.correctPin) {
      state.pinLocked = true;
      pinError.textContent = "";
      lockIconWrap.classList.add("unlocked");
      setTimeout(() => {
        showScreen("screen-balloons");
      }, 650);
    } else {
      triggerPinError("Not quite right, try our special code");
      state.enteredPin = "";
      updatePinDots();
    }
  }

  function triggerPinError(message) {
    pinError.textContent = message;
    pinDotsWrap.classList.remove("shake");
    void pinDotsWrap.offsetWidth;
    pinDotsWrap.classList.add("shake");
  }

  // ==================== SCREEN 2: BALLOONS (ENHANCED) ====================
  function initBalloonsScreen() {
    balloonSlots.forEach((slot, idx) => {
      const btn = slot.querySelector(".balloon-btn");
      btn.addEventListener("click", () => handleBalloonTap(idx));
    });

    balloonsNextBtn.addEventListener("click", () => {
      startQuiz();
      showScreen("screen-quiz");
    });
  }

  function spawnConfettiBurst(container, symbols, count) {
    container.innerHTML = "";
    const palette = ["#E85D9E", "#8ECDF4", "#FFF4FA", "#B8E2FA", "#C13C7B"];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.textContent = symbols[i % symbols.length];
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const dist = 32 + Math.random() * 44;
      piece.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      piece.style.setProperty("--ty", `${Math.sin(angle) * dist - 10}px`);
      piece.style.setProperty("--rot", `${(Math.random() - 0.5) * 160}deg`);
      piece.style.color = palette[i % palette.length];
      frag.appendChild(piece);
    }
    container.appendChild(frag);
  }

  function handleBalloonTap(idx) {
    if (state.balloonsRevealed[idx]) return;
    state.balloonsRevealed[idx] = true;

    const slot = balloonSlots[idx];
    const btn = slot.querySelector(".balloon-btn");
    const sparkles = slot.querySelector(".balloon-sparkles");
    const confettiLayer = slot.querySelector(".confetti-layer");
    const card = slot.querySelector(".word-glass-card");

    btn.classList.add("popped");
    btn.disabled = true;
    if (sparkles) sparkles.classList.add("hidden");
    if (confettiLayer) {
      spawnConfettiBurst(confettiLayer, ["♥", "✦", "✧"], 8);
    }

    setTimeout(() => {
      btn.classList.add("hidden");
      const word = DATA.balloons[idx].word;
      card.innerHTML = "";
      card.classList.remove("hidden");

      const frag = document.createDocumentFragment();
      let globalCharIdx = 0;
      word.split(" ").forEach((token) => {
        const wordSpan = document.createElement("span");
        wordSpan.className = "word-unit";
        Array.from(token).forEach((ch) => {
          const span = document.createElement("span");
          span.className = "reveal-char";
          span.textContent = ch;
          span.style.animationDelay = `${globalCharIdx * 0.04}s`;
          globalCharIdx += 1;
          wordSpan.appendChild(span);
        });
        frag.appendChild(wordSpan);
      });
      card.appendChild(frag);

      if (state.balloonsRevealed.every(Boolean)) {
        const revealWait = word.length * 40 + 220;
        setTimeout(revealFinalSentence, revealWait);
      }
    }, 300);
  }

  function revealFinalSentence() {
    const words = DATA.finalBalloonSentence.split(" ");
    finalSentenceBox.innerHTML = "";
    finalSentenceBox.classList.remove("hidden");

    words.forEach((word, i) => {
      const span = document.createElement("span");
      span.className = "sentence-word";
      span.textContent = word;
      span.style.animationDelay = `${i * 0.24}s`;
      finalSentenceBox.appendChild(span);
    });

    const totalDelay = words.length * 240 + 480;
    setTimeout(() => {
      balloonsNextBtn.classList.remove("hidden");
    }, totalDelay);
  }

  // ==================== SCREEN 3: QUIZ ====================
  function startQuiz() {
    state.quizIndex = 0;
    state.quizResults = [];
    state.quizLocked = false;
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const questions = DATA.quizQuestions;
    const total = questions.length;
    const q = questions[state.quizIndex];

    quizProgressText.textContent = `Question ${state.quizIndex + 1} of ${total}`;
    quizProgressFill.style.width = `${((state.quizIndex + 1) / total) * 100}%`;

    if (q.image && q.image.trim() !== "") {
      quizImage.src = q.image;
      quizImageWrap.classList.remove("hidden");
    } else {
      quizImage.removeAttribute("src");
      quizImageWrap.classList.add("hidden");
    }

    quizQuestionText.textContent = q.question;
    quizOptions.innerHTML = "";

    const letters = ["A", "B", "C", "D"];
    q.options.slice(0, 4).forEach((optionText, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      btn.innerHTML = `<span class="option-badge">${letters[optIdx]}</span><span></span>`;
      btn.querySelector("span:last-child").textContent = optionText;
      btn.addEventListener("click", () => handleQuizAnswer(optIdx, btn));
      quizOptions.appendChild(btn);
    });

    state.quizLocked = false;
  }

  function handleQuizAnswer(selectedIndex, selectedBtn) {
    if (state.quizLocked) return;
    state.quizLocked = true;

    const currentQ = DATA.quizQuestions[state.quizIndex];
    const isCorrect = selectedIndex === currentQ.correctAnswer;

    state.quizResults.push({
      questionIndex: state.quizIndex,
      selectedIndex,
      isCorrect
    });

    Array.from(quizOptions.querySelectorAll(".quiz-option-btn")).forEach((b) => {
      b.disabled = true;
    });
    selectedBtn.classList.add("selected");
    saveSettings();

    setTimeout(() => {
      quizBody.classList.add("switching");
      setTimeout(() => {
        state.quizIndex += 1;
        if (state.quizIndex < DATA.quizQuestions.length) {
          renderQuizQuestion();
          quizBody.classList.remove("switching");
        } else {
          quizBody.classList.remove("switching");
          renderQuizResults();
          showScreen("screen-result");
        }
      }, 240);
    }, 300);
  }

  // ==================== LIGHTBOX (FULL-SCREEN IMAGE PREVIEW) ====================
  function initLightbox() {
    quizImageWrap.addEventListener("click", (e) => {
      e.stopPropagation();
      const src = quizImage.getAttribute("src");
      if (!src) return;
      lightboxImg.src = src;
      imageLightbox.classList.add("open");
      imageLightbox.setAttribute("aria-hidden", "false");
    });

    lightboxClose.addEventListener("click", closeLightbox);
    imageLightbox.addEventListener("click", (e) => {
      if (e.target === imageLightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && imageLightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  function closeLightbox() {
    imageLightbox.classList.remove("open");
    imageLightbox.setAttribute("aria-hidden", "true");
  }

  // ==================== SCREEN 4: FINAL QUIZ RESULT ====================
  function renderQuizResults() {
    const total = DATA.quizQuestions.length;
    const correct = state.quizResults.filter((r) => r.isCorrect).length;
    const wrong = total - correct;
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

    statTotal.textContent = String(total);
    statCorrect.textContent = String(correct);
    statWrong.textContent = String(wrong);
    statScore.textContent = `${correct}/${total}`;
    resultPercentage.textContent = `${percentage}%`;

    const circumference = 2 * Math.PI * 66;
    scoreRingProgress.style.strokeDasharray = `${circumference}`;
    scoreRingProgress.style.strokeDashoffset = `${circumference}`;
    requestAnimationFrame(() => {
      const offset = circumference - (percentage / 100) * circumference;
      scoreRingProgress.style.strokeDashoffset = `${offset}`;
    });

    if (percentage === 100) {
      resultMessage.textContent = "A perfect score! You know my heart completely, Dharshu.";
    } else if (percentage >= 70) {
      resultMessage.textContent = "So close to perfection — and honestly, you already have a 100% in my heart.";
    } else {
      resultMessage.textContent = "No matter the score, every moment with you is still my favorite.";
    }

    // Build detailed per-question answer review
    resultReviewList.innerHTML = "";
    const frag = document.createDocumentFragment();

    DATA.quizQuestions.forEach((q, idx) => {
      const record = state.quizResults.find((r) => r.questionIndex === idx);
      const userIdx = record ? record.selectedIndex : -1;
      const isCorrect = record ? record.isCorrect : false;
      const userText = userIdx >= 0 && q.options[userIdx] !== undefined ? q.options[userIdx] : "No answer";
      const correctText = q.options[q.correctAnswer] || "";

      const item = document.createElement("div");
      item.className = `review-item ${isCorrect ? "is-correct" : "is-wrong"}`;

      const head = document.createElement("div");
      head.className = "review-head";
      const qNum = document.createElement("span");
      qNum.className = "review-qnum";
      qNum.textContent = `Question ${idx + 1}`;
      const badge = document.createElement("span");
      badge.className = `review-status ${isCorrect ? "correct" : "wrong"}`;
      badge.textContent = isCorrect ? "CORRECT" : "WRONG";
      head.appendChild(qNum);
      head.appendChild(badge);

      const qText = document.createElement("p");
      qText.className = "review-question";
      qText.textContent = q.question;

      const userAns = document.createElement("p");
      userAns.className = `review-answer ${isCorrect ? "user-correct" : "user-wrong"}`;
      userAns.textContent = `Your answer: ${userText}`;

      item.appendChild(head);
      item.appendChild(qText);
      item.appendChild(userAns);

      if (!isCorrect) {
        const rightAns = document.createElement("p");
        rightAns.className = "review-answer correct-ans";
        rightAns.textContent = `Correct answer: ${correctText}`;
        item.appendChild(rightAns);
      }

      frag.appendChild(item);
    });

    resultReviewList.appendChild(frag);
  }

  resultNextBtn.addEventListener("click", () => {
    prepareLetterScreen();
    showScreen("screen-letter");
  });

  // ==================== SCREEN 5: 7-STEP ENVELOPE & LOVE LETTER ====================
  function initLetterScreen() {
    letterPrompt.textContent = "A Special Letter For You";
    state.fullLetterText = [
      DATA.letter.greeting,
      "",
      ...DATA.letter.paragraphs.flatMap((p) => [p, ""]),
      DATA.letter.closing,
      DATA.letter.signature
    ].join("\n");

    envelope3d.addEventListener("click", openEnvelopeSequence);
    envelope3d.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && !state.letterOpened) {
        e.preventDefault();
        openEnvelopeSequence();
      }
    });
    skipTypingBtn.addEventListener("click", finishTypingImmediately);
    letterNextBtn.addEventListener("click", () => {
      showScreen("screen-music");
    });
  }

  function clearLetterTimers() {
    clearTimeout(state.typingTimer);
    state.letterTimers.forEach((id) => clearTimeout(id));
    state.letterTimers = [];
  }

  function prepareLetterScreen() {
    clearLetterTimers();
    state.letterOpened = false;
    state.typingDone = false;
    state.letterCharIndex = 0;

    envelopeStage.classList.remove("sparkles-active");
    envelope3d.setAttribute("role", "button");
    envelope3d.setAttribute("tabindex", "0");
    envelope3d.classList.remove(
      "stage-scale",
      "seal-broken",
      "flap-open",
      "paper-slide-out",
      "paper-expanded"
    );
    sealParticles.innerHTML = "";
    tapHint.classList.remove("hidden");
    letterTypedText.textContent = "";
    letterCursor.classList.add("hidden");
    skipTypingBtn.classList.add("hidden");
    letterNextBtn.classList.add("hidden");
  }

  function openEnvelopeSequence() {
    if (state.letterOpened) return;
    state.letterOpened = true;
    envelope3d.removeAttribute("role");
    envelope3d.removeAttribute("tabindex");
    tapHint.classList.add("hidden");

    // STEP 1: Envelope gently moves forward and scales up
    envelope3d.classList.add("stage-scale");

    // STEP 2: Wax seal breaks with particle animation
    state.letterTimers.push(
      setTimeout(() => {
        envelope3d.classList.add("seal-broken");
        spawnConfettiBurst(sealParticles, ["♥", "✦", "✧"], 6);
      }, 260)
    );

    // STEP 3: Top envelope flap rotates open in 3D
    state.letterTimers.push(
      setTimeout(() => {
        envelope3d.classList.add("flap-open");
      }, 480)
    );

    // STEP 4: Paper slowly slides upward from inside the envelope
    state.letterTimers.push(
      setTimeout(() => {
        envelope3d.classList.add("paper-slide-out");
      }, 900)
    );

    // STEP 5: Paper expands and settles in the center of the screen
    state.letterTimers.push(
      setTimeout(() => {
        envelope3d.classList.add("paper-expanded");
      }, 1450)
    );

    // STEP 6: Subtle sparkles appear around the paper
    state.letterTimers.push(
      setTimeout(() => {
        envelopeStage.classList.add("sparkles-active");
      }, 1620)
    );

    // STEP 7: Only after the paper has fully settled, start typing
    state.letterTimers.push(
      setTimeout(() => {
        letterCursor.classList.remove("hidden");
        skipTypingBtn.classList.remove("hidden");
        typeNextCharacter();
      }, 1850)
    );
  }

  function typeNextCharacter() {
    if (state.typingDone) return;

    if (state.letterCharIndex < state.fullLetterText.length) {
      letterTypedText.textContent += state.fullLetterText.charAt(state.letterCharIndex);
      state.letterCharIndex += 1;
      letterScroll.scrollTop = letterScroll.scrollHeight;

      state.typingTimer = setTimeout(typeNextCharacter, DATA.letter.typingSpeedMs);
    } else {
      completeLetterTyping();
    }
  }

  function finishTypingImmediately() {
    clearTimeout(state.typingTimer);
    letterTypedText.textContent = state.fullLetterText;
    letterScroll.scrollTop = letterScroll.scrollHeight;
    completeLetterTyping();
  }

  function completeLetterTyping() {
    state.typingDone = true;
    letterCursor.classList.add("hidden");
    skipTypingBtn.classList.add("hidden");
    letterNextBtn.classList.remove("hidden");
  }

  // ==================== SCREEN 6: MUSIC PLAYER ====================
  function initMusicPlayer() {
    musicTitle.textContent = DATA.music.title;
    musicArtist.textContent = DATA.music.artist;
    musicArtwork.src = DATA.music.artwork;
    audioPlayer.src = DATA.music.src;
    audioPlayer.volume = state.volume;
    audioPlayer.muted = state.isMuted;
    volumeSlider.value = String(state.volume);
    updateVolumeIcons();

    playPauseBtn.addEventListener("click", togglePlayPause);
    replaySongBtn.addEventListener("click", () => {
      audioPlayer.currentTime = 0;
      audioPlayer.play().catch(() => {});
    });

    musicSeek.addEventListener("input", () => {
      if (!audioPlayer.duration) return;
      const targetTime = (Number(musicSeek.value) / 100) * audioPlayer.duration;
      audioPlayer.currentTime = targetTime;
    });

    volumeSlider.addEventListener("input", () => {
      state.volume = Number(volumeSlider.value);
      state.isMuted = state.volume === 0;
      audioPlayer.volume = state.volume;
      audioPlayer.muted = state.isMuted;
      updateVolumeIcons();
      saveSettings();
    });

    muteBtn.addEventListener("click", () => {
      state.isMuted = !state.isMuted;
      audioPlayer.muted = state.isMuted;
      updateVolumeIcons();
      saveSettings();
    });

    audioPlayer.addEventListener("loadedmetadata", () => {
      timeTotal.textContent = formatTime(audioPlayer.duration);
    });

    audioPlayer.addEventListener("timeupdate", () => {
      if (!audioPlayer.duration) return;
      const percent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
      musicSeek.value = String(percent);
      timeCurrent.textContent = formatTime(audioPlayer.currentTime);
    });

    audioPlayer.addEventListener("play", () => {
      musicCard.classList.add("playing");
      playIcon.classList.add("hidden");
      pauseIcon.classList.remove("hidden");
      playPauseBtn.setAttribute("aria-label", "Pause song");
    });

    audioPlayer.addEventListener("pause", () => {
      musicCard.classList.remove("playing");
      playIcon.classList.remove("hidden");
      pauseIcon.classList.add("hidden");
      playPauseBtn.setAttribute("aria-label", "Play song");
    });

    audioPlayer.addEventListener("ended", () => {
      musicCard.classList.remove("playing");
      playIcon.classList.remove("hidden");
      pauseIcon.classList.add("hidden");
      musicSeek.value = "0";
      timeCurrent.textContent = "0:00";
    });
  }

  function togglePlayPause() {
    if (audioPlayer.paused) {
      audioPlayer.play().catch(() => {});
    } else {
      audioPlayer.pause();
    }
  }

  function updateVolumeIcons() {
    const muted = state.isMuted || state.volume === 0;
    volOnIcon.classList.toggle("hidden", muted);
    volOffIcon.classList.toggle("hidden", !muted);
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  }

  // ==================== RESET / RESTART EXPERIENCE ====================
  function restartExperience() {
    audioPlayer.pause();
    audioPlayer.currentTime = 0;

    state.enteredPin = "";
    state.pinLocked = false;
    pinError.textContent = "";
    lockIconWrap.classList.remove("unlocked");
    updatePinDots();

    state.balloonsRevealed = [false, false, false];
    balloonSlots.forEach((slot) => {
      const btn = slot.querySelector(".balloon-btn");
      const sparkles = slot.querySelector(".balloon-sparkles");
      const confettiLayer = slot.querySelector(".confetti-layer");
      const card = slot.querySelector(".word-glass-card");
      btn.classList.remove("popped", "hidden");
      btn.disabled = false;
      if (sparkles) sparkles.classList.remove("hidden");
      if (confettiLayer) confettiLayer.innerHTML = "";
      card.classList.add("hidden");
      card.innerHTML = "";
    });
    finalSentenceBox.classList.add("hidden");
    finalSentenceBox.innerHTML = "";
    balloonsNextBtn.classList.add("hidden");

    state.quizIndex = 0;
    state.quizResults = [];
    state.quizLocked = false;
    resultReviewList.innerHTML = "";
    closeLightbox();

    prepareLetterScreen();
    showScreen("screen-pin");
  }

  restartBtn.addEventListener("click", restartExperience);
  finishRestartBtn.addEventListener("click", restartExperience);

  // ==================== FULLSCREEN & PWA ====================
  function isStandaloneMode() {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
    );
  }

  function isFullscreenActive() {
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function enterFullscreen() {
    if (isFullscreenActive() || isStandaloneMode()) return;
    const el = document.documentElement;
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (typeof req === "function") {
      try {
        const res = req.call(el);
        if (res && typeof res.catch === "function") {
          res.catch(() => {});
        }
      } catch (_) {
        // Ignore browser restriction errors
      }
    }
  }

  function updateFullscreenButton(hasInteracted) {
    const fsBtn = document.getElementById("fullscreen-btn");
    if (!fsBtn) return;
    const canRequest = Boolean(
      document.documentElement.requestFullscreen ||
      document.documentElement.webkitRequestFullscreen
    );
    if (!canRequest || isStandaloneMode() || isFullscreenActive() || !hasInteracted) {
      fsBtn.classList.add("hidden");
    } else {
      fsBtn.classList.remove("hidden");
    }
  }

  function initFullscreenAndPWA() {
    let hasInteracted = false;
    const fsBtn = document.getElementById("fullscreen-btn");

    const onFirstInteraction = () => {
      if (hasInteracted) return;
      hasInteracted = true;
      enterFullscreen();
      updateFullscreenButton(hasInteracted);
    };

    document.addEventListener("pointerdown", onFirstInteraction, { once: true, passive: true });
    document.addEventListener("keydown", onFirstInteraction, { once: true });

    const onFsChange = () => updateFullscreenButton(hasInteracted);
    document.addEventListener("fullscreenchange", onFsChange);
    document.addEventListener("webkitfullscreenchange", onFsChange);

    if (fsBtn) {
      fsBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        enterFullscreen();
      });
    }

    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  // ==================== BOOTSTRAP ====================
  loadSettings();
  initBackgroundEffects();
  initFullscreenAndPWA();
  initPinScreen();
  initBalloonsScreen();
  initLightbox();
  initLetterScreen();
  initMusicPlayer();
})();
