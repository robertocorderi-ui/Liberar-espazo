/* ==========================================================================
   Espazo Libre — Lóxica principal, voz en galego, accesibilidade e progreso
   ========================================================================== */

(function () {
  const STORAGE_KEY = "espazo_libre_state_v1";
  const FONT_LABELS = ["Pequena", "Normal", "Grande", "Moi grande"];

  const defaultState = {
    deviceId: null,
    fontScale: 1,
    highContrast: false,
    projectorMode: false,
    slowSpeech: false,
    completedSteps: {},
    completedMissions: {},
    storageBefore: "",
    storageAfter: ""
  };

  let state = loadState();
  let currentView = "welcome";
  let currentMissionIndex = 0;
  let currentStepIndex = 0;
  let isSpeaking = false;
  let activeSpeakButton = null;

  /* Referencias DOM */
  const el = {
    body: document.body,
    btnHome: document.getElementById("btn-home"),
    btnChangeDevice: document.getElementById("btn-change-device"),
    currentDeviceLabel: document.getElementById("current-device-label"),
    btnFontDec: document.getElementById("btn-font-dec"),
    btnFontInc: document.getElementById("btn-font-inc"),
    fontSizeIndicator: document.getElementById("font-size-indicator"),
    btnContrast: document.getElementById("btn-contrast"),
    btnProjector: document.getElementById("btn-projector"),
    btnGlossary: document.getElementById("btn-glossary"),

    globalProgressBar: document.getElementById("global-progress-bar"),
    globalProgressText: document.getElementById("global-progress-text"),
    globalProgressFill: document.getElementById("global-progress-fill"),
    progressTrackAria: document.getElementById("progress-track-aria"),
    btnOpenIndex: document.getElementById("btn-open-index"),

    views: {
      welcome: document.getElementById("view-welcome"),
      dashboard: document.getElementById("view-dashboard"),
      step: document.getElementById("view-step"),
      complete: document.getElementById("view-complete")
    },

    /* Welcome */
    btnWelcomeSpeak: document.getElementById("btn-welcome-speak"),
    deviceCards: document.querySelectorAll(".device-card"),
    speedToggleBtns: document.querySelectorAll(".speed-toggle-btn"),

    /* Dashboard */
    dashboardDeviceBadge: document.getElementById("dashboard-device-badge"),
    btnContinueMission: document.getElementById("btn-continue-mission"),
    btnResetProgress: document.getElementById("btn-reset-progress"),
    inputStorageBefore: document.getElementById("input-storage-before"),
    inputStorageAfter: document.getElementById("input-storage-after"),
    trackerResult: document.getElementById("tracker-result"),
    missionsList: document.getElementById("missions-list"),

    /* Step view */
    btnBackToDashboard: document.getElementById("btn-back-to-dashboard"),
    missionNumberBadge: document.getElementById("mission-number-badge"),
    stepCounterBadge: document.getElementById("step-counter-badge"),
    missionNameBanner: document.getElementById("mission-name-banner"),
    stepDots: document.getElementById("step-dots"),
    stepBigNum: document.getElementById("step-big-num"),
    stepTitle: document.getElementById("step-title"),
    btnStepSpeak: document.getElementById("btn-step-speak"),
    stepDescription: document.getElementById("step-description"),
    stepBulletsBox: document.getElementById("step-bullets-box"),
    stepBullets: document.getElementById("step-bullets"),
    stepSafeBox: document.getElementById("step-safe-box"),
    stepSafeText: document.getElementById("step-safe-text"),
    stepWarningBox: document.getElementById("step-warning-box"),
    stepWarningText: document.getElementById("step-warning-text"),
    stepTipBox: document.getElementById("step-tip-box"),
    stepTipText: document.getElementById("step-tip-text"),

    stepStorageInline: document.getElementById("step-storage-inline"),
    inlineStorageLabel: document.getElementById("inline-storage-label"),
    inlineStorageInput: document.getElementById("inline-storage-input"),
    btnSaveInlineStorage: document.getElementById("btn-save-inline-storage"),
    inlineStorageFeedback: document.getElementById("inline-storage-feedback"),

    visualDeviceTag: document.getElementById("visual-device-tag"),
    phoneMockupContainer: document.getElementById("phone-mockup-container"),
    practiceFeedback: document.getElementById("practice-feedback"),

    btnPrevStep: document.getElementById("btn-prev-step"),
    chkStepDone: document.getElementById("chk-step-done"),
    btnNextStep: document.getElementById("btn-next-step"),

    /* Complete view */
    completeStorageSummary: document.getElementById("complete-storage-summary"),
    completeMissionsSummary: document.getElementById("complete-missions-summary"),
    btnPrintSummary: document.getElementById("btn-print-summary"),
    btnCompleteDashboard: document.getElementById("btn-complete-dashboard"),

    /* Modais */
    modalGlossary: document.getElementById("modal-glossary"),
    btnCloseGlossary: document.getElementById("btn-close-glossary"),
    modalReset: document.getElementById("modal-reset"),
    btnCloseReset: document.getElementById("btn-close-reset"),
    btnCancelReset: document.getElementById("btn-cancel-reset"),
    btnConfirmReset: document.getElementById("btn-confirm-reset")
  };

  /* ========================================================================
     Persistencia
     ======================================================================== */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return { ...defaultState, ...parsed };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignorar se o navegador bloquea localStorage
    }
  }

  /* ========================================================================
     Controis de accesibilidade (Letra, Contraste, Modo Aula, Velocidade voz)
     ======================================================================== */
  function applyAccessibilityUI() {
    el.body.dataset.fontScale = String(state.fontScale);
    el.fontSizeIndicator.textContent = FONT_LABELS[state.fontScale] || "Normal";
    el.btnFontDec.disabled = state.fontScale <= 0;
    el.btnFontInc.disabled = state.fontScale >= 3;

    el.body.dataset.contrast = state.highContrast ? "high" : "normal";
    el.btnContrast.setAttribute("aria-pressed", String(state.highContrast));

    el.body.dataset.projector = state.projectorMode ? "true" : "false";
    el.btnProjector.setAttribute("aria-pressed", String(state.projectorMode));

    el.speedToggleBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(state.slowSpeech));
      btn.textContent = state.slowSpeech ? "🐢 Lectura amodiño: SI" : "🐢 Ler máis amodiño";
    });
  }

  /* ========================================================================
     Lectura en voz alta (Web Speech API)
     ======================================================================== */
  function getBestVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    // Preferimos voz en galego (gl-ES / gl), senón castelán (es-ES / es)
    return (
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("gl")) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("es-es")) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("es")) ||
      voices[0] ||
      null
    );
  }

  function stopSpeaking() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    isSpeaking = false;
    if (activeSpeakButton) {
      resetSpeakButtonUI(activeSpeakButton);
      activeSpeakButton = null;
    }
  }

  function resetSpeakButtonUI(btn) {
    btn.classList.remove("speaking");
    const icon = btn.querySelector(".voice-icon");
    const label = btn.querySelector(".voice-label");
    if (icon) icon.textContent = "🔊";
    if (label) {
      label.textContent =
        btn.id === "btn-welcome-speak" ? "Escoitar a benvida" : "Escoitar este paso";
    }
  }

  function speakText(text, buttonEl) {
    if (!("speechSynthesis" in window)) {
      alert("Este navegador non ten lectura en voz alta dispoñible.");
      return;
    }

    // Se xa estaba lendo con este mesmo botón, paramos
    if (isSpeaking && activeSpeakButton === buttonEl) {
      stopSpeaking();
      return;
    }

    stopSpeaking();

    const utterance = new SpeechSynthesisUtterance(text);
    const voice = getBestVoice();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = "gl-ES";
    }
    utterance.rate = state.slowSpeech ? 0.72 : 0.94;
    utterance.pitch = 1.0;

    isSpeaking = true;
    activeSpeakButton = buttonEl;
    buttonEl.classList.add("speaking");
    const icon = buttonEl.querySelector(".voice-icon");
    const label = buttonEl.querySelector(".voice-label");
    if (icon) icon.textContent = "⏹️";
    if (label) label.textContent = "Parar lectura";

    utterance.onend = () => stopSpeaking();
    utterance.onerror = () => stopSpeaking();

    window.speechSynthesis.speak(utterance);
  }

  /* ========================================================================
     Xestión de vistas e navegación
     ======================================================================== */
  function getMissions() {
    return window.ESPAZO_DATA.getMissionsForDevice(state.deviceId || "samsung");
  }

  function showView(viewName) {
    stopSpeaking();
    currentView = viewName;

    Object.entries(el.views).forEach(([key, section]) => {
      section.classList.toggle("active", key === viewName);
    });

    const hasDevice = Boolean(state.deviceId);
    el.btnChangeDevice.classList.toggle("hidden", !hasDevice);
    el.globalProgressBar.classList.toggle("hidden", !hasDevice || viewName === "welcome");

    if (hasDevice) {
      const dev = window.ESPAZO_DATA.DEVICES[state.deviceId];
      el.currentDeviceLabel.textContent = dev.shortName;
    }

    updateGlobalProgress();
    window.scrollTo(0, 0);
  }

  function updateGlobalProgress() {
    const missions = getMissions();
    const total = missions.length;
    const doneCount = missions.filter((m) => state.completedMissions[m.id]).length;
    const pct = Math.round((doneCount / total) * 100);

    el.globalProgressText.textContent = `${doneCount} de ${total} misións completadas`;
    el.globalProgressFill.style.width = `${pct}%`;
    el.progressTrackAria.setAttribute("aria-valuenow", String(pct));
  }

  /* ========================================================================
     VISTA 2: Dashboard / Índice de misións
     ======================================================================== */
  function renderDashboard() {
    const dev = window.ESPAZO_DATA.DEVICES[state.deviceId || "samsung"];
    const missions = getMissions();

    el.dashboardDeviceBadge.textContent = `📱 Guía adaptada para ${dev.name}`;

    // Atopar a primeira misión sen completar para o botón principal
    const nextIdx = missions.findIndex((m) => !state.completedMissions[m.id]);
    if (nextIdx === -1) {
      el.btnContinueMission.textContent = "🎉 Ver o resumo final";
    } else if (nextIdx === 0 && Object.keys(state.completedSteps).length === 0) {
      el.btnContinueMission.textContent = "▶ Comezar polo Paso 1";
    } else {
      el.btnContinueMission.textContent = `▶ Continuar no Paso ${nextIdx + 1}`;
    }

    // Inputs de espazo antes/despois
    el.inputStorageBefore.value = state.storageBefore;
    el.inputStorageAfter.value = state.storageAfter;
    updateTrackerResult();

    // Lista de tarxetas de misións
    el.missionsList.innerHTML = "";
    missions.forEach((mission, idx) => {
      const isDone = Boolean(state.completedMissions[mission.id]);
      const card = document.createElement("button");
      card.type = "button";
      card.className = `mission-card${isDone ? " completed" : ""}`;
      card.setAttribute("role", "listitem");

      card.innerHTML = `
        <div class="mission-index-circle" aria-hidden="true">
          ${isDone ? "✓" : mission.number}
        </div>
        <div class="mission-card-body">
          <div class="mission-card-top">
            <span class="mission-card-title">${mission.icon} ${mission.title}</span>
            <span class="tag-impact ${mission.impactLevel === "medium" ? "medium" : ""}">${mission.impact}</span>
          </div>
          <p class="mission-card-desc">${mission.shortDesc}</p>
        </div>
        <span class="mission-card-cta">
          ${isDone ? "✅ Feito • Repasar" : "Abrir paso →"}
        </span>
      `;

      card.addEventListener("click", () => openMission(idx, 0));
      el.missionsList.appendChild(card);
    });
  }

  function updateTrackerResult() {
    const before = parseFloat(state.storageBefore);
    const after = parseFloat(state.storageAfter);

    if (!Number.isNaN(before) && !Number.isNaN(after)) {
      const diff = +(after - before).toFixed(2);
      if (diff > 0) {
        el.trackerResult.textContent = `🎉 Xenial! Gañaches ${diff.toString().replace(".", ",")} GB de espazo libre!`;
        el.trackerResult.classList.add("positive");
      } else if (diff === 0) {
        el.trackerResult.textContent = "Mesmo espazo libre polo de agora. Proba a baleirar a Papeleira ou WhatsApp!";
        el.trackerResult.classList.remove("positive");
      } else {
        el.trackerResult.textContent = "Revisa se anotaches o espazo «libre» ou o «ocupado».";
        el.trackerResult.classList.remove("positive");
      }
    } else {
      el.trackerResult.textContent = "Anota os dous números para ver o espazo gañado.";
      el.trackerResult.classList.remove("positive");
    }
  }

  /* ========================================================================
     VISTA 3: Paso concreto dunha misión
     ======================================================================== */
  function openMission(missionIdx, stepIdx = 0) {
    currentMissionIndex = missionIdx;
    currentStepIndex = stepIdx;
    renderCurrentStep();
    showView("step");
  }

  function stepKey(missionId, stepIdx) {
    return `${missionId}:${stepIdx}`;
  }

  function renderCurrentStep() {
    const dev = window.ESPAZO_DATA.DEVICES[state.deviceId || "samsung"];
    const missions = getMissions();
    const mission = missions[currentMissionIndex];
    const step = mission.steps[currentStepIndex];

    // Cabeceira da misión
    el.missionNumberBadge.textContent = `Misión ${mission.number} de ${missions.length}`;
    el.stepCounterBadge.textContent = `Paso ${currentStepIndex + 1} de ${mission.steps.length}`;
    el.missionNameBanner.textContent = `${mission.icon} ${mission.title}`;

    // Puntiños de pasos da misión
    el.stepDots.innerHTML = "";
    mission.steps.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      const isDone = Boolean(state.completedSteps[stepKey(mission.id, idx)]);
      dot.className = `step-dot${idx === currentStepIndex ? " active" : ""}${isDone ? " done" : ""}`;
      dot.setAttribute("aria-label", `Ir ao paso ${idx + 1} de ${mission.steps.length}`);
      dot.addEventListener("click", () => {
        stopSpeaking();
        currentStepIndex = idx;
        renderCurrentStep();
      });
      el.stepDots.appendChild(dot);
    });

    // Contido do paso
    el.stepBigNum.textContent = String(currentStepIndex + 1);
    el.stepTitle.textContent = step.title;
    el.stepDescription.textContent = step.description;

    // Lista de viñetas (accións concretas)
    if (step.bullets && step.bullets.length > 0) {
      el.stepBulletsBox.classList.remove("hidden");
      el.stepBullets.innerHTML = "";
      step.bullets.forEach((b) => {
        const li = document.createElement("li");
        li.textContent = b;
        el.stepBullets.appendChild(li);
      });
    } else {
      el.stepBulletsBox.classList.add("hidden");
    }

    // Caixa segura
    if (step.safe) {
      el.stepSafeBox.classList.remove("hidden");
      el.stepSafeText.textContent = step.safe;
    } else {
      el.stepSafeBox.classList.add("hidden");
    }

    // Caixa de precaución
    if (step.warning) {
      el.stepWarningBox.classList.remove("hidden");
      el.stepWarningText.textContent = step.warning;
    } else {
      el.stepWarningBox.classList.add("hidden");
    }

    // Caixa de consello
    if (step.tip) {
      el.stepTipBox.classList.remove("hidden");
      el.stepTipText.textContent = step.tip;
    } else {
      el.stepTipBox.classList.add("hidden");
    }

    // Caixa opcional de anotar GB (no paso inicial e no paso final)
    if (step.storageInline) {
      el.stepStorageInline.classList.remove("hidden");
      const isBefore = step.storageInline === "before";
      el.inlineStorageLabel.textContent = isBefore
        ? "Anota aquí cantos GB libres ves agora no teu móbil (opcional):"
        : "Anota aquí cantos GB libres tes agora ao rematar (opcional):";
      el.inlineStorageInput.value = isBefore ? state.storageBefore : state.storageAfter;
      el.inlineStorageFeedback.textContent = "";
    } else {
      el.stepStorageInline.classList.add("hidden");
    }

    // Esquema visual interactivo
    el.visualDeviceTag.textContent = `Pantalla de exemplo (${dev.shortName})`;
    el.phoneMockupContainer.innerHTML = window.ESPAZO_MOCKUPS.render(step.mockup, dev.id);
    el.practiceFeedback.classList.add("hidden");

    // Enlazar botón interactivo de práctica dentro do debuxo do móbil
    const targets = el.phoneMockupContainer.querySelectorAll(".mock-target");
    targets.forEach((target) => {
      target.addEventListener("click", () => {
        const msg =
          target.getAttribute("data-practice-msg") ||
          "✅ Moi ben! Así mesmo tes que premer no teu móbil.";
        el.practiceFeedback.textContent = msg;
        el.practiceFeedback.classList.remove("hidden");
      });
    });

    // Checkbox "Xa o fixen"
    const key = stepKey(mission.id, currentStepIndex);
    el.chkStepDone.checked = Boolean(state.completedSteps[key]);

    // Botóns Anterior / Seguinte
    el.btnPrevStep.disabled = currentMissionIndex === 0 && currentStepIndex === 0;
    const isLastStepOfMission = currentStepIndex === mission.steps.length - 1;
    const isLastMission = currentMissionIndex === missions.length - 1;

    if (isLastStepOfMission && isLastMission) {
      el.btnNextStep.textContent = "🎉 Rematar e ver resumo";
    } else if (isLastStepOfMission) {
      el.btnNextStep.textContent = "Seguinte misión →";
    } else {
      el.btnNextStep.textContent = "Seguinte paso →";
    }
  }

  function buildStepSpeechText() {
    const missions = getMissions();
    const mission = missions[currentMissionIndex];
    const step = mission.steps[currentStepIndex];

    const parts = [
      `Paso ${currentStepIndex + 1}: ${step.title}.`,
      step.description
    ];
    if (step.bullets && step.bullets.length) {
      parts.push("Fai isto no teu móbil: " + step.bullets.join(". "));
    }
    if (step.warning) {
      parts.push("Atención: " + step.warning);
    }
    if (step.safe) {
      parts.push("Podes estar tranquilo: " + step.safe);
    }
    return parts.join(" ");
  }

  /* ========================================================================
     VISTA 4: Resumo final
     ======================================================================== */
  function renderCompleteView() {
    const missions = getMissions();
    el.completeMissionsSummary.innerHTML = "";
    missions.forEach((m) => {
      const done = Boolean(state.completedMissions[m.id]);
      const li = document.createElement("li");
      li.innerHTML = `<span aria-hidden="true">${done ? "✅" : "⬜"}</span> <span>${m.number}. ${m.title}</span>`;
      el.completeMissionsSummary.appendChild(li);
    });

    const before = parseFloat(state.storageBefore);
    const after = parseFloat(state.storageAfter);
    if (!Number.isNaN(before) && !Number.isNaN(after) && after > before) {
      const diff = +(after - before).toFixed(2);
      el.completeStorageSummary.textContent = `📊 Empezaches con ${before.toString().replace(".", ",")} GB libres e agora tes ${after.toString().replace(".", ",")} GB libres. Liberaches ${diff.toString().replace(".", ",")} GB de espazo!`;
      el.completeStorageSummary.classList.remove("hidden");
    } else {
      el.completeStorageSummary.classList.add("hidden");
    }
  }

  /* ========================================================================
     Modais
     ======================================================================== */
  function openModal(modalEl) {
    modalEl.classList.remove("hidden");
    const closeBtn = modalEl.querySelector(".btn-close-modal");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalEl) {
    modalEl.classList.add("hidden");
  }

  /* ========================================================================
     Eventos
     ======================================================================== */
  function bindEvents() {
    // Cargar voces en canto estean listas no navegador
    if ("speechSynthesis" in window && window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = () => getBestVoice();
    }

    // Logo / Inicio
    el.btnHome.addEventListener("click", () => {
      if (state.deviceId) {
        renderDashboard();
        showView("dashboard");
      } else {
        showView("welcome");
      }
    });

    // Cambiar de teléfono
    el.btnChangeDevice.addEventListener("click", () => {
      showView("welcome");
    });

    // Tamaño da letra
    el.btnFontDec.addEventListener("click", () => {
      if (state.fontScale > 0) {
        state.fontScale -= 1;
        saveState();
        applyAccessibilityUI();
      }
    });
    el.btnFontInc.addEventListener("click", () => {
      if (state.fontScale < 3) {
        state.fontScale += 1;
        saveState();
        applyAccessibilityUI();
      }
    });

    // Alto contraste
    el.btnContrast.addEventListener("click", () => {
      state.highContrast = !state.highContrast;
      saveState();
      applyAccessibilityUI();
    });

    // Modo Aula / Proxector
    el.btnProjector.addEventListener("click", () => {
      state.projectorMode = !state.projectorMode;
      saveState();
      applyAccessibilityUI();
    });

    // Velocidade de voz
    el.speedToggleBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.slowSpeech = !state.slowSpeech;
        saveState();
        applyAccessibilityUI();
      });
    });

    // Benvida -> voz
    el.btnWelcomeSpeak.addEventListener("click", () => {
      const text =
        "Benvido á guía Espazo Libre. Imos liberar espazo no teu móbil paso a paso, sen présas e sen medo. Non vas borrar nada importante sen confirmar ti primeiro. Para comezar, preme no cadrado do teu teléfono: Samsung, Xiaomi, outro Android ou iPhone.";
      speakText(text, el.btnWelcomeSpeak);
    });

    // Selección de dispositivo
    el.deviceCards.forEach((card) => {
      card.addEventListener("click", () => {
        state.deviceId = card.dataset.device;
        saveState();
        renderDashboard();
        showView("dashboard");
      });
    });

    // Barra global -> ver índice
    el.btnOpenIndex.addEventListener("click", () => {
      renderDashboard();
      showView("dashboard");
    });

    // Dashboard -> Continuar
    el.btnContinueMission.addEventListener("click", () => {
      const missions = getMissions();
      const nextIdx = missions.findIndex((m) => !state.completedMissions[m.id]);
      if (nextIdx === -1) {
        renderCompleteView();
        showView("complete");
      } else {
        openMission(nextIdx, 0);
      }
    });

    // Inputs de espazo no Dashboard
    el.inputStorageBefore.addEventListener("input", (e) => {
      state.storageBefore = e.target.value;
      saveState();
      updateTrackerResult();
    });
    el.inputStorageAfter.addEventListener("input", (e) => {
      state.storageAfter = e.target.value;
      saveState();
      updateTrackerResult();
    });

    // Gardar espazo inline dentro do paso 1 ou paso final
    el.btnSaveInlineStorage.addEventListener("click", () => {
      const missions = getMissions();
      const step = missions[currentMissionIndex].steps[currentStepIndex];
      const val = el.inlineStorageInput.value.trim();
      if (!val) {
        el.inlineStorageFeedback.textContent = "Escribe primeiro un número (por exemplo 2.5).";
        return;
      }
      if (step.storageInline === "before") {
        state.storageBefore = val;
        el.inlineStorageFeedback.textContent = `✅ Anotado! Empezas con ${val.replace(".", ",")} GB libres.`;
      } else {
        state.storageAfter = val;
        const before = parseFloat(state.storageBefore);
        const after = parseFloat(val);
        if (!Number.isNaN(before) && !Number.isNaN(after) && after > before) {
          const diff = +(after - before).toFixed(2);
          el.inlineStorageFeedback.textContent = `🎉 Fantástico! Liberaches ${diff.toString().replace(".", ",")} GB de espazo!`;
        } else {
          el.inlineStorageFeedback.textContent = `✅ Anotado! Agora tes ${val.replace(".", ",")} GB libres.`;
        }
      }
      saveState();
    });

    // Paso -> Volver ao dashboard
    el.btnBackToDashboard.addEventListener("click", () => {
      renderDashboard();
      showView("dashboard");
    });

    // Paso -> Voz
    el.btnStepSpeak.addEventListener("click", () => {
      speakText(buildStepSpeechText(), el.btnStepSpeak);
    });

    // Paso -> Checkbox feito
    el.chkStepDone.addEventListener("change", () => {
      const missions = getMissions();
      const mission = missions[currentMissionIndex];
      const key = stepKey(mission.id, currentStepIndex);
      if (el.chkStepDone.checked) {
        state.completedSteps[key] = true;
      } else {
        delete state.completedSteps[key];
      }
      // Se todos os pasos da misión están feitos, marcamos a misión
      const allDone = mission.steps.every((_, idx) => state.completedSteps[stepKey(mission.id, idx)]);
      if (allDone) {
        state.completedMissions[mission.id] = true;
      }
      saveState();
      updateGlobalProgress();
      renderCurrentStep();
    });

    // Paso -> Anterior
    el.btnPrevStep.addEventListener("click", () => {
      stopSpeaking();
      const missions = getMissions();
      if (currentStepIndex > 0) {
        currentStepIndex -= 1;
        renderCurrentStep();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (currentMissionIndex > 0) {
        currentMissionIndex -= 1;
        currentStepIndex = missions[currentMissionIndex].steps.length - 1;
        renderCurrentStep();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    // Paso -> Seguinte
    el.btnNextStep.addEventListener("click", () => {
      stopSpeaking();
      const missions = getMissions();
      const mission = missions[currentMissionIndex];

      // Marcar o paso actual como feito automaticamente ao avanzar
      state.completedSteps[stepKey(mission.id, currentStepIndex)] = true;

      if (currentStepIndex < mission.steps.length - 1) {
        currentStepIndex += 1;
        saveState();
        renderCurrentStep();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        // Fin da misión actual
        state.completedMissions[mission.id] = true;
        saveState();
        updateGlobalProgress();

        if (currentMissionIndex < missions.length - 1) {
          currentMissionIndex += 1;
          currentStepIndex = 0;
          renderCurrentStep();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          renderCompleteView();
          showView("complete");
        }
      }
    });

    // Vista final -> Imprimir / Volver
    el.btnPrintSummary.addEventListener("click", () => window.print());
    el.btnCompleteDashboard.addEventListener("click", () => {
      renderDashboard();
      showView("dashboard");
    });

    // Modal Dicionario
    el.btnGlossary.addEventListener("click", () => openModal(el.modalGlossary));
    el.btnCloseGlossary.addEventListener("click", () => closeModal(el.modalGlossary));
    el.modalGlossary.addEventListener("click", (e) => {
      if (e.target === el.modalGlossary) closeModal(el.modalGlossary);
    });

    // Modal Reiniciar
    el.btnResetProgress.addEventListener("click", () => openModal(el.modalReset));
    el.btnCloseReset.addEventListener("click", () => closeModal(el.modalReset));
    el.btnCancelReset.addEventListener("click", () => closeModal(el.modalReset));
    el.modalReset.addEventListener("click", (e) => {
      if (e.target === el.modalReset) closeModal(el.modalReset);
    });
    el.btnConfirmReset.addEventListener("click", () => {
      state.completedSteps = {};
      state.completedMissions = {};
      state.storageBefore = "";
      state.storageAfter = "";
      saveState();
      closeModal(el.modalReset);
      renderDashboard();
      updateGlobalProgress();
    });

    // Pechar modais con tecla Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal(el.modalGlossary);
        closeModal(el.modalReset);
      }
    });
  }

  /* ========================================================================
     Inicialización
     ======================================================================== */
  function init() {
    applyAccessibilityUI();
    bindEvents();

    if (state.deviceId && window.ESPAZO_DATA.DEVICES[state.deviceId]) {
      renderDashboard();
      showView("dashboard");
    } else {
      showView("welcome");
    }
  }

  init();
})();
