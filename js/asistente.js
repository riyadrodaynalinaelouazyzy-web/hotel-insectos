(() => {
  "use strict";

  // Configuración del asistente remoto. Para volver al modo solo local, cambia useRemoteWorker a false.
  const ASSISTANT_CONFIG = Object.freeze({
    workerUrl: "https://asistente-hotel-insectos.rcuentaparaia1.workers.dev",
    useRemoteWorker: true,
    // En pruebas registra los fallos y el respaldo; cambia a false para silenciar este diagnóstico.
    debugWorkerErrors: true
  });
  const STORAGE_KEY = "hotelInsectosAssistantEnabled";
  const GREETING = "¡Hola! Soy el asistente del proyecto. Puedo ayudarte con los insectos, los materiales, el juego y las distintas secciones de la web. Escribe tu pregunta cuando quieras.";

  /*
   * BASE DE CONOCIMIENTO LOCAL
   * Edita keywords y respuesta para ampliar los temas disponibles sin añadir accesos de navegación al chat.
   */
  const ASSISTANT_KNOWLEDGE = {
    topics: [
      { priority: 2, keywords: ["volver atras", "atras navegador", "boton atras", "ir a la portada", "volver a la portada"], answer: "El botón Atrás del navegador recorre las vistas anteriores y cierra primero el asistente o un modal abierto. Usa Portada para volver a la bienvenida y Menú para volver al menú principal." },
      { priority: 1, keywords: ["navegar por la web", "como funciona la web", "menu principal", "apartados", "secciones", "empezar"], answer: "Desde la portada, pulsa Empezar para ver el menú. También puedes usar Menú, Portada, Apartados o el control por voz. Cada control tiene un nombre visible y accesible." },
      { priority: 5, keywords: ["ocho compartimentos", "8 materiales", "tronco perforado", "materiales del hotel", "cañas de bambu", "para que sirven las cañas", "para que sirven las canas", "paja", "corteza, líquenes y ramillas", "hojas secas", "tejas", "piedras", "ladrillos huecos", "hotel construido", "donde esta el hotel", "donde esta el hotel de insectos", "ubicacion del hotel"], answer: "El módulo documenta ocho compartimentos: cañas de bambú, paja, corteza, líquenes y ramillas, hojas secas, tejas cerámicas, piedras, ladrillos huecos y una rodaja de tronco perforada en el tejado. La foto muestra el montaje en interior; la ilustración es un esquema y omite el tronco como pieza independiente." },
      { priority: 8, keywords: ["abejas solitarias", "pican las abejas", "abeja pica", "osmía", "osmia bicornis", "osmia cornuta", "operculo", "nido sellado", "cañas ocupadas", "como observo los nidos", "observar nidos"], answer: "Algunas abejas solitarias, como Osmia bicornis y Osmia cornuta, pueden nidificar en cavidades estrechas con fondo cerrado. Un tapón de barro suele verse liso; uno hecho con hojas puede mostrar bordes recortados, pero no identifica por sí solo la especie. No abras ni retires cañas selladas. Las hembras pueden picar si se manipulan, aunque no defienden una colonia social." },
      { priority: 7, keywords: ["que bichos hay", "que bichos podria haber", "que animales hay en el hotel", "animales del hotel", "quienes viven en el hotel"], answer: "El proyecto todavía no confirma qué animales ocupan el hotel. Como visitantes posibles, las cañas pueden servir a abejas albañiles y abejas cortahojas; la paja puede dar refugio a crisopas verdes y mariquitas; las grietas también pueden alojar arañas, cochinillas o ciempiés. Una observación cuidadosa permite averiguar quién aparece sin abrir los refugios." },
      { priority: 8, keywords: ["diferencia insectos arañas", "arañas insectos", "aracnidos", "aracnido", "collembola", "cochinillas crustaceos", "miriapodos", "ciempiés", "milpies"], answer: "Las arañas, los opiliones y los ácaros son arácnidos, no insectos. Los adultos suelen tener cuatro pares de patas y no tienen antenas. Los insectos tienen tres pares de patas en el tórax y un par de antenas. Ciempiés y milpiés son miriápodos; las cochinillas de humedad son crustáceos isópodos; los colémbolos se clasifican fuera de Insecta." },
      { priority: 8, keywords: ["ladrillos huecos abejas", "mito de los ladrillos", "huecos de veinte milimetros", "arañas en ladrillos", "tejas arañas"], answer: "Los huecos de los ladrillos del hotel, de alrededor de 20 mm y abiertos por ambos extremos, son demasiado anchos y ventilados para la mayoría de abejas que anidan en cavidades. Pueden servir de refugio a arañas, opiliones o ciempiés. El hotel ya está construido; observa sus límites sin abrir ni desmontar compartimentos." },
      { priority: 7, keywords: ["crisopa", "chrysoperla carnea", "mariquita", "coccinella septempunctata", "tijereta", "forficula auricularia"], answer: "Chrysoperla carnea puede pasar el invierno como adulto en diapausa; sus larvas depredan pulgones. Coccinella septempunctata también consume pulgones. Forficula auricularia es una tijereta, un insecto del orden Dermaptera. La presencia de estas especies en el hotel debe comprobarse, no suponerse." },
      { priority: 6, keywords: ["hojas secas mantillo", "piedras humedad suelo", "mantillo humedo", "balda seca"], answer: "En el módulo, hojas y piedras están sobre baldas elevadas de madera y tras una malla. No forman suelo húmedo ni mantillo húmedo en el suelo; ofrecen, como máximo, refugios secos temporales. Conviene comprobar que no retengan agua tras la lluvia." },
      { priority: 7, keywords: ["foto interior", "hotel dentro del taller", "ubicacion definitiva", "altura orientacion", "tablero de madera prensada"], answer: "Las fotografías disponibles documentan el montaje y el hotel terminado; no indican el emplazamiento definitivo. El lugar exacto no está especificado." },
      { priority: 7, keywords: ["seguimiento fenologico", "cuanto dura seguimiento", "quince dias", "censo de biodiversidad", "resultados del censo", "observaciones del hotel", "diapausa invierno"], answer: "El proyecto se propuso comprobar si los insectos usan el hotel y hacer un censo de biodiversidad de 15 días, con al menos cinco días de observación. No hay registros ni resultados disponibles, y no se anuncia un seguimiento anual." },
      { priority: 5, keywords: ["parásitos hotel", "parasitos y cleptoparasitos", "mantenimiento del hotel", "megachile sculpturalis", "isodontia mexicana", "especies exoticas"], answer: "Como información general, los hoteles pueden concentrar parásitos y depredadores. Una observación aislada no basta para identificar especies; no abras cavidades cerradas ni manipules nidos. No hay observaciones de esas especies registradas para este proyecto ni un calendario de revisiones." },
      { priority: 3, keywords: ["ecoescuelas", "eco escuela", "bandera verde", "siete pasos"], answer: "Ecoescuelas es una iniciativa internacional de educación ambiental coordinada por FEE y gestionada en España por ADEAC. Su metodología tiene siete pasos: comité ambiental, ecoauditoría, plan de acción, seguimiento y evaluación, integración curricular, información y comunicación, y código de conducta." },
      { priority: 4, keywords: ["polinizacion", "87,5", "75 por ciento cultivos", "35 por ciento produccion", "84 por ciento europa"], answer: "Las cifras dependen de la medida: Ollerton et al. estimaron que cerca del 87,5 % de las plantas con flor son polinizadas por animales; Klein et al. hallaron que 87 de los 115 cultivos principales se benefician de la polinización y que los cultivos dependientes representan alrededor del 35 % del volumen mundial. Son cifras sobre plantas y cultivos, no sobre toda la producción alimentaria." },
      { priority: 3, keywords: ["juego", "leaderboard", "puntuacion", "record", "apodo", "oleadas"], answer: "En el juego, elige un material, colócalo en el tablero y defiende el hotel por carriles. Puedes pausar y reiniciar. Las puntuaciones se guardan en este navegador bajo un apodo." },
      { priority: 2, keywords: ["video entrada", "intro", "saltar intro"], answer: "Al pulsar Empezar se reproduce la secuencia de apertura y después se abre el menú. Saltar intro permite ir directamente al menú. Es una animación experimental generada con IA a partir de una fotografía previa; la foto real documenta el módulo construido." },
      { priority: 2, keywords: ["canva", "presentacion", "diapositivas"], answer: "La pestaña Presentación de Canva muestra la presentación del proyecto. Usa «Abrir presentación en Canva» si la vista integrada no aparece; el botón de pantalla completa amplía el visor." },
      { priority: 2, keywords: ["podcast", "audio", "escuchar"], answer: "La pestaña Pódcast incluye el guion-resumen de la pieza. El pódcast y su guion completo están en preparación; la sección ofrece una sinopsis breve." },
      { priority: 2, keywords: ["video del proyecto", "video informativo"], answer: "La pestaña Vídeo ofrece un resumen textual del recorrido mientras el montaje audiovisual final no está disponible." },
      { priority: 2, keywords: ["preguntas frecuentes", "faq"], answer: "Las preguntas frecuentes reúnen información sobre los materiales, las fotografías, los nidos, los grupos de artrópodos, los resultados documentados y Ecoescuelas." },
      { priority: 2, keywords: ["sobre nosotros", "equipo", "quienes somos"], answer: "El proyecto lo realizó alumnado de 2.º de Bachillerato de Ciencias del IES Alonso de Ercilla, en Ocaña, en la asignatura de Investigación y Desarrollo Científico." }
    ],
    fallback: { answer: "No encuentro ese tema en mi guía local todavía. Prueba con materiales, insectos, nidos, Ecoescuelas, seguimiento, ubicación, juego o navegación." }
  };



  const toggle = document.querySelector("#assistantToggle");
  const widget = document.querySelector(".assistant-widget");
  const toggleLabel = document.querySelector("#assistantToggleLabel");
  const panel = document.querySelector("#assistantPanel");
  const closeButton = document.querySelector("#assistantClose");
  const messages = document.querySelector("#assistantMessages");
  const form = document.querySelector("#assistantForm");
  const input = document.querySelector("#assistantInput");
  const privacyNote = document.querySelector("#assistantPrivacy");
  const sendButton = form.querySelector(".assistant-send");
  const clearButton = document.querySelector("#assistantClear");
  const quickQuestions = document.querySelector("#assistantQuickQuestions");
  let enabled = false;
  let isSending = false;
  let activeRequestId = 0;
  let available = isAssistantAvailable();
  let greetingShown = false;
  let requestEpoch = 0;
  const pendingRequests = new Set();

  function readPreference() {
    try { return localStorage.getItem(STORAGE_KEY) === "true"; }
    catch { return false; }
  }

  function savePreference(value) {
    try { localStorage.setItem(STORAGE_KEY, String(value)); }
    catch { /* El asistente sigue funcionando durante esta sesión si el almacenamiento no está disponible. */ }
  }

  function stripAssistantFlagFromCurrentState() {
    const current = window.history.state;
    if (!current || current.assistantOpen !== true) return;
    const clean = { ...current };
    delete clean.assistantOpen;
    window.history.replaceState(clean, "");
  }

  function addAssistantHistoryEntry() {
    const current = window.history.state;
    if (current?.assistantOpen === true) return;
    const base = current?.hotelApp
      ? current
      : { hotelApp: true, view: document.querySelector(".view.is-active")?.id || "bienvenida", modal: null };
    window.history.pushState({ ...base, assistantOpen: true }, "");
  }

  function updateToggle() {
    toggle.setAttribute("aria-pressed", String(enabled));
    toggle.setAttribute("aria-label", enabled ? "Minimizar el asistente del hotel" : "Abrir el asistente del hotel");
    toggleLabel.textContent = enabled ? "Minimizar" : "Asistente";
    widget.hidden = !available;
    panel.hidden = !enabled || !available;
    panel.inert = !enabled || !available;
    document.body.classList.toggle("assistant-panel-open", enabled && available);
    if (privacyNote) {
      privacyNote.textContent = isValidWorkerUrl()
        ? "Se usa la guía local y, si está disponible, el servicio remoto amplía algunas respuestas. No incluyas datos personales."
        : "Respuestas de la guía local; tus preguntas no se envían ni se guardan. No incluyas datos personales.";
    }
  }

  function appendMessage(text, author) {
    const row = document.createElement("div");
    row.className = `assistant-message assistant-message-${author}`;
    row.setAttribute("role", author === "assistant" ? "status" : "listitem");
    if (author === "assistant" && text === "Pensando…") row.classList.add("is-pending");
    populateMessage(row, text);
    messages.append(row);
    return row;
  }

  function populateMessage(row, text) {
    row.classList.remove("is-pending");
    row.replaceChildren();
    const paragraph = document.createElement("p");
    if (window.renderScientificText) window.renderScientificText(paragraph, text);
    else paragraph.textContent = text;
    row.append(paragraph);
  }

  function normalize(text) {
    return text.toLocaleLowerCase("es")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[¿?¡!.,;:()]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function stem(word) {
    if (word.length > 5 && word.endsWith("iones")) return word.slice(0, -5) + "ion";
    if (word.length > 5 && /(?:es|os|as)$/.test(word)) return word.slice(0, -2);
    if (word.length > 4 && word.endsWith("s")) return word.slice(0, -1);
    return word;
  }

  function findBestTopic(question) {
    const normalized = normalize(question);
    const words = normalized.split(" ").map(stem).filter(Boolean);
    const wordSet = new Set(words);
    const bigrams = new Set(words.slice(0, -1).map((word, index) => `${word} ${words[index + 1]}`));
    let bestTopic = null;
    let bestScore = 0;
    ASSISTANT_KNOWLEDGE.topics.forEach((topic) => {
      let lexicalScore = 0;
      topic.keywords.forEach((keyword) => {
        const normalizedKeyword = normalize(keyword);
        if (normalized === normalizedKeyword) lexicalScore += 12;
        else if (normalized.includes(normalizedKeyword)) lexicalScore += 8 + Math.min(4, normalizedKeyword.split(" ").length);
        else {
          const parts = normalizedKeyword.split(" ").map(stem);
          const matched = parts.filter((part) => wordSet.has(part)).length;
          if (parts.length === 2 && bigrams.has(parts.join(" "))) lexicalScore += 7;
          else if (matched === parts.length && parts.length > 1) lexicalScore += 4 + parts.length;
          else if (matched && parts.length === 1) lexicalScore += 2;
        }
      });
      const score = lexicalScore > 0 ? lexicalScore * 10 + (topic.priority || 0) : 0;
      if (score > bestScore) { bestTopic = topic; bestScore = score; }
    });
    return bestScore >= 5 ? bestTopic : null;
  }


  function resolveAssistantMessage(question) {
    const normalized = normalize(question);
    if (/^(hola|buenas|buenos dias|buenas tardes|buenas noches)$/.test(normalized)) {
      return { answer: "¡Hola! Pregúntame por el hotel, el juego o la navegación de la web." };
    }
    if (/^(gracias|muchas gracias|perfecto gracias|te lo agradezco)$/.test(normalized)) {
      return { answer: "¡De nada! Si te surge otra duda, aquí tienes la guía rápida." };
    }
    if (/^(adios|hasta luego|hasta pronto|nos vemos)$/.test(normalized)) return { answer: "¡Hasta luego! Puedes volver cuando quieras para seguir explorando el hotel." };
    return findBestTopic(question) || ASSISTANT_KNOWLEDGE.fallback;
  }

  function isAssistantAvailable(view = document.querySelector(".view.is-active")?.id, tab = document.querySelector("[data-info-tab].is-selected")?.dataset.infoTab) {
    if (view === "intro") return false;
    return true;
  }

  function isValidWorkerUrl() {
    if (!ASSISTANT_CONFIG.useRemoteWorker) return false;
    try { return new URL(ASSISTANT_CONFIG.workerUrl).protocol === "https:"; }
    catch { return false; }
  }

  function warnWorkerFallback(reason, error) {
    if (!ASSISTANT_CONFIG.debugWorkerErrors) return;
    if (error) console.warn("[Asistente Worker] " + reason + ". Se utilizará la respuesta local.", error);
    else console.warn("[Asistente Worker] " + reason + ". Se utilizará la respuesta local.");
  }

  async function resolveWithWorker(question, controller) {
    let timeout = 0;
    try {
      if (controller) timeout = window.setTimeout(() => controller.abort(), 5000);
      const request = fetch(ASSISTANT_CONFIG.workerUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history: [...messages.querySelectorAll(".assistant-message")].slice(-7).map((row) => row.textContent.trim()).filter(Boolean) }),
        signal: controller?.signal
      });
      const response = await Promise.race([request, new Promise((_, reject) => {
        if (!timeout) timeout = window.setTimeout(() => {
          if (controller) controller.abort();
          reject(new Error("timeout"));
        }, 5000);
      })]);
      if (response.status !== 200) {
        warnWorkerFallback("No se pudo completar la respuesta remota");
        return null;
      }
      const payload = await response.json();
      const remoteAnswer = payload && [payload.answer, payload.text, payload.reply, payload.response]
        .find((value) => typeof value === "string" && value.trim().length > 0);
      if (remoteAnswer === undefined) {
        warnWorkerFallback("La respuesta remota estaba vacía");
        return null;
      }
      return remoteAnswer;
    } catch (error) {
      if (!controller?.userCancelled) warnWorkerFallback("El servicio remoto no respondió a tiempo o no estaba disponible");
      return null;
    } finally {
      if (timeout) window.clearTimeout(timeout);
    }
  }


  async function getAssistantReply(question, controller) {
    try {
      const local = resolveAssistantMessage(question);
      const normalized = normalize(question);
      const quickLocal = /^(hola|buenas|buenos dias|buenas tardes|buenas noches|gracias|muchas gracias|perfecto gracias|adios|hasta luego)$/.test(normalized);
      const topic = findBestTopic(question);
      if (quickLocal || !isValidWorkerUrl() || topic) return local;
      const remoteAnswer = await resolveWithWorker(question, controller);
      if (remoteAnswer !== null) {
        return { answer: remoteAnswer };
      }
      const fallback = resolveAssistantMessage(question); return { answer: "No he podido conectar con la guía remota; esta respuesta procede de la guía local. " + fallback.answer, offline: true };
    } finally {
      if (controller) pendingRequests.delete(controller);
    }
  }

  function sendQuestion(question) {
    const cleanQuestion = question.trim().slice(0, 320);
    if (!cleanQuestion || !enabled || isSending) return;
    isSending = true;
    sendButton.disabled = true;
    quickQuestions.hidden = true;
    appendMessage(cleanQuestion, "user");
    input.value = "";
    const loadingMessage = appendMessage("Pensando…", "assistant");
    const requestEpochAtStart = requestEpoch;
    const requestId = ++activeRequestId;

    let controller = null;
    if (typeof AbortController === "function") {
      try { controller = new AbortController(); }
      catch { controller = null; }
    }
    if (controller) pendingRequests.add(controller);
    getAssistantReply(cleanQuestion, controller).then((reply) => {
      if (!enabled || requestEpochAtStart !== requestEpoch) return;
      populateMessage(loadingMessage, reply.answer);
    }).catch(() => {
      // Defensa final: los fallos no técnicos tampoco deben bloquear el chat.
      if (controller) pendingRequests.delete(controller);
      if (enabled && requestEpochAtStart === requestEpoch) {
        const fallback = resolveAssistantMessage(cleanQuestion);
        populateMessage(loadingMessage, fallback.answer);
      }
    }).finally(() => {
      if (requestId === activeRequestId) {
        isSending = false;
        sendButton.disabled = false;
      }
    });
  }

  function sameVisibleRoute(state) {
    if (!state?.hotelApp) return false;
    const activeView = document.querySelector(".view.is-active")?.id;
    if (state.view !== activeView) return false;

    const modal = document.querySelector(".modal:not([hidden])");
    const visibleModal = modal?.id === "modalMaterial" ? "material" : modal?.id === "modalGuia" ? "guia" : modal?.id === "galleryModal" ? "gallery" : null;
    if ((state.modal || null) !== visibleModal) return false;
    if (state.view === "info") {
      const selectedTab = document.querySelector("[data-info-tab].is-selected")?.dataset.infoTab || "desarrollada";
      if ((state.infoTab || "desarrollada") !== selectedTab) return false;
    }
    if (state.modal === "material") {
      const visibleIndex = Number(document.querySelector("#modalNumber")?.textContent.match(/\d+/)?.[0] || 1) - 1;
      if ((state.materialIndex ?? 0) !== visibleIndex) return false;
    }
    if (state.modal === "gallery") {
      const visibleIndex = Number(document.querySelector("#galleryPosition")?.textContent.match(/\d+/)?.[0] || 1) - 1;
      if ((state.galleryIndex ?? 0) !== visibleIndex) return false;
    }
    return true;
  }

  function setEnabled(value, { historyMode = "none", persist = true, restoreFocus = false } = {}) {
    const wasEnabled = enabled;
    enabled = Boolean(value);
    if (persist) savePreference(enabled);

    if (enabled && !wasEnabled) {
      if (!greetingShown) {
        appendMessage(GREETING, "assistant");
        greetingShown = true;
      }
      quickQuestions.hidden = false;
      if (historyMode === "push") addAssistantHistoryEntry();
      window.requestAnimationFrame(() => input.focus({ preventScroll: true }));
    } else if (!enabled && wasEnabled) {
      requestEpoch++;
      pendingRequests.forEach((controller) => { controller.userCancelled = true; controller.abort(); });
      pendingRequests.clear();
      if (historyMode === "replace") stripAssistantFlagFromCurrentState();
    }

    updateToggle();
    window.dispatchEvent(new CustomEvent("hotel:assistantchange", { detail: { open: enabled } }));
    if (restoreFocus) toggle.focus({ preventScroll: true });
  }

  function handleBackNavigation(event) {
    const state = event.state;
    if (state?.assistantOpen === true) {
      // Forward navigation can restore the assistant only if the user still has it enabled.
      if (!enabled && readPreference()) setEnabled(true, { historyMode: "none", persist: false });
      return;
    }
    if (!enabled) return;

    const sameRoute = sameVisibleRoute(state);
    setEnabled(false, { historyMode: "none", persist: true, restoreFocus: true });
    // When only the assistant entry was popped, avoid re-rendering the same view and resetting scroll.
    if (sameRoute) event.stopImmediatePropagation();
  }

  toggle.addEventListener("click", () => {
    if (enabled) setEnabled(false, { historyMode: "replace" });
    else setEnabled(true, { historyMode: "push" });
  });
  closeButton.addEventListener("click", () => setEnabled(false, { historyMode: "replace", restoreFocus: true }));
  clearButton.addEventListener("click", () => {
    requestEpoch++;
    activeRequestId++;
    pendingRequests.forEach((controller) => { controller.userCancelled = true; controller.abort(); });
    pendingRequests.clear();
    messages.replaceChildren();
    greetingShown = false;
    isSending = false;
    sendButton.disabled = false;
    quickQuestions.hidden = false;
    if (enabled) {
      appendMessage(GREETING, "assistant");
      greetingShown = true;
      input.focus({ preventScroll: true });
    }
  });
  document.querySelector("#assistantShowQuestions")?.addEventListener("click", () => { quickQuestions.hidden = !quickQuestions.hidden; });
  quickQuestions.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button) sendQuestion(button.textContent);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && enabled) {
      event.preventDefault();
      event.stopImmediatePropagation();
      setEnabled(false, { historyMode: "replace", restoreFocus: true });
    }
  }, true);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendQuestion(input.value);
  });
  window.addEventListener("popstate", handleBackNavigation, true);
  window.addEventListener("hotel:viewchange", (event) => {
    if (event.detail?.view === "intro" && enabled) {
      setEnabled(false, { historyMode: "replace", persist: true });
    }
    available = isAssistantAvailable(event.detail?.view, event.detail?.infoTab);
    updateToggle();
  });
  window.addEventListener("hotel:modalchange", (event) => {
    if (event.detail?.open && enabled) setEnabled(false, { historyMode: "replace", persist: true });
  });

  // Por defecto queda minimizado al cargar para respetar la navegación inicial.
  setEnabled(false, { historyMode: "none", persist: false });
})();
