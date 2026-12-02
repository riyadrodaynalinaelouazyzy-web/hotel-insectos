(() => {
  "use strict";

  const button = document.querySelector("#voiceToggle");
  const label = document.querySelector("#voiceToggleLabel");
  const status = document.querySelector("#voiceStatus");
  if (!button || !label || !status) return;

  function dismissStatus() {
    status.hidden = true;
    window.clearTimeout(statusTimer);
    statusTimer = 0;
  }
  document.querySelector("#voiceStatusClose")?.addEventListener("click", dismissStatus);
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  let active = false;
  let listening = false;
  let restartTimer = 0;
  let finalizing = false;
  let statusTimer = 0;

  function announce(message) {
    const text = status.querySelector("span"); if (text) text.textContent = message; else status.textContent = message;
    status.hidden = false; window.clearTimeout(statusTimer);
    if (!message.includes("escuchando comandos")) statusTimer = window.setTimeout(dismissStatus, 6500);
  }

  function updateButton() {
    button.setAttribute("aria-pressed", String(active));
    button.setAttribute("aria-label", active ? "Desactivar control por voz" : "Activar control por voz");
    label.textContent = active ? "Desactivar voz" : "Voz";
    button.title = active ? (listening ? "Control por voz activo y escuchando" : "Control por voz activo") : "Activar control por voz";
  }

  function isTextEntry(element) {
    return Boolean(element && (element.matches("input, textarea, select") || element.isContentEditable));
  }

  function normalize(value) {
    return value.toLocaleLowerCase("es")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function runCommand(raw) {
    const command = normalize(raw);
    if (!command) return;
    if (/^(desactivar voz|apagar voz|parar voz|desactivar control por voz)$/.test(command)) { stop(); return; }

    const tell = (message) => announce(`Control por voz activo. ${message}`);
    const nav = (target) => {
      window.dispatchEvent(new CustomEvent("hotel:voicecommand", { detail: { action: "navigate", target } }));
      tell(`Abriendo ${target === "bienvenida" ? "la portada" : target === "hub" ? "el menú principal" : target === "info" ? "Info" : target === "nosotros" ? "Sobre nosotros" : target === "preguntas" ? "Preguntas frecuentes" : target === "ecoescuelas" ? "Ecoescuelas" : target === "juego" ? "Juego" : target === "hotel" ? "el hotel" : target}.`);
    };
    const click = (selector) => document.querySelector(selector)?.click();

    if (/^empezar$/.test(command)) { click("#empezar"); tell("Empezando la entrada."); return; }
    if (/^saltar intro$/.test(command)) { click("#saltarIntro"); tell("Abriendo el menú principal."); return; }
    if (/^(ir al )?menu( principal)?$|^abrir menu$/.test(command)) { nav("hub"); return; }
    if (/^(ir a la )?portada$|^volver a la portada$|^ir al inicio$/.test(command)) { nav("bienvenida"); return; }
    if (/^(abrir )?hotel$|^ir al hotel$|^materiales$|^abrir materiales$/.test(command)) { nav("hotel"); return; }
    if (/^(abrir )?juego$|^ir al juego$/.test(command)) { nav("juego"); return; }
    if (/^(abrir )?ecoescuelas$|^ir a ecoescuelas$/.test(command)) { nav("ecoescuelas"); return; }
    if (/^(abrir )?info$|^abrir informacion$|^informacion$/.test(command)) { nav("info"); return; }
    if (/^(abrir )?informacion desarrollada$|^informacion detallada$/.test(command)) { window.dispatchEvent(new CustomEvent("hotel:voicecommand", { detail: { action: "infoTab", tab: "desarrollada" } })); tell("Abriendo Información desarrollada."); return; }
    if (/^(abrir )?preguntas frecuentes$|^ir a preguntas frecuentes$/.test(command)) { nav("preguntas"); return; }
    if (/^(abrir )?sobre nosotros$|^(abrir )?equipo$/.test(command)) { nav("nosotros"); return; }
    if (/^(abrir )?guia$|^que hacer$/.test(command)) {
      window.dispatchEvent(new CustomEvent("hotel:voicecommand", { detail: { action: "guide" } }));
      tell("He abierto la guía."); return;
    }
    if (/^(abrir )?asistente$|^abrir chat$/.test(command)) {
      if (document.querySelector("#assistantToggle")?.getAttribute("aria-pressed") !== "true") click("#assistantToggle");
      tell("He abierto el asistente."); return;
    }
    if (/^(cerrar|minimizar) asistente$|^cerrar chat$/.test(command)) { click("#assistantClose"); tell("He minimizado el asistente."); return; }
    if (/^(cerrar|salir de) ventana$|^cerrar ficha$|^cerrar modal$/.test(command)) { click(".modal:not([hidden]) [data-close-modal]"); tell("He cerrado la ventana."); return; }
    if (/^(abrir )?canva$|^presentacion$|^abrir presentacion$/.test(command)) {
      window.dispatchEvent(new CustomEvent("hotel:voicecommand", { detail: { action: "infoTab", tab: "canva" } })); tell("He abierto la presentación."); return;
    }
    if (/^(abrir )?video$|^pestana video$/.test(command)) {
      window.dispatchEvent(new CustomEvent("hotel:voicecommand", { detail: { action: "infoTab", tab: "video" } })); tell("He abierto Vídeo."); return;
    }
    if (/^(abrir )?podcast$|^pestana podcast$/.test(command)) {
      window.dispatchEvent(new CustomEvent("hotel:voicecommand", { detail: { action: "infoTab", tab: "podcast" } })); tell("He abierto Pódcast."); return;
    }
    if (/^(foto real|ver foto real)$/.test(command)) { if (document.querySelector("#alternarHotel")?.textContent === "Ver foto real") click("#alternarHotel"); tell("Mostrando la fotografía real."); return; }
    if (/^(ilustracion|ver ilustracion|version ilustrada)$/.test(command)) { if (document.querySelector("#alternarHotel")?.textContent === "Ver versión ilustrada") click("#alternarHotel"); tell("Mostrando la ilustración."); return; }
    const labels=["canas","paja","corteza","hojas","tejas","piedras","ladrillos","tronco"];
    const numberMatch=command.match(/^(?:abrir )?(?:compartimento )?(uno|dos|tres|cuatro|cinco|seis|siete|ocho|[1-8])$/);
    const numbers={uno:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8};
    let materialIndex=numberMatch?(numbers[numberMatch[1]]||Number(numberMatch[1]))-1:labels.findIndex(label=>command.includes(label));
    if(command.includes("bambu"))materialIndex=0;if(command.includes("ramillas"))materialIndex=2;if(command.includes("ceramicas"))materialIndex=4;if(command.includes("huecos"))materialIndex=6;
    if(materialIndex>=0&&materialIndex<8){if(document.querySelector("#hotel").hidden)nav("hotel");if(materialIndex===7&&document.querySelector("#alternarHotel")?.textContent==="Ver foto real")click("#alternarHotel");document.querySelectorAll("#puntosHotel .hotspot")[materialIndex]?.click();tell("Abriendo compartimento "+(materialIndex+1)+".");return;}
    if (/^(siguiente foto|foto siguiente)$/.test(command)) { click("#galleryNext"); tell("Siguiente fotografía."); return; }
    if (/^(foto anterior|anterior foto)$/.test(command)) { click("#galleryPrevious"); tell("Fotografía anterior."); return; }
    if (/^(cerrar presentacion ampliada|cerrar vista ampliada( de canva)?)$/.test(command)) { if(document.querySelector(".canva-layout.is-expanded"))click("#canvaFullscreen"); tell("Vista ampliada cerrada."); return; }
    if (/^(cambiar velocidad|velocidad|velocidad del juego|velocidad (uno|una|dos|1|2))$/.test(command)) { const current=document.querySelector("#tdSpeed")?.textContent||""; const wantsTwo=/\b(dos|2)$/.test(command); if ((wantsTwo&&!current.includes("2×"))||(!wantsTwo&&/^(velocidad uno|velocidad una|velocidad 1)$/.test(command)&&!current.includes("1×"))||/^(cambiar velocidad|velocidad|velocidad del juego)$/.test(command)) click("#tdSpeed"); tell("Velocidad actualizada."); return; }
    if (/^(activar pala|usar pala|retirar material)$/.test(command)) { if(document.querySelector("#tdShovel")?.getAttribute("aria-pressed")!=="true")click("#tdShovel");tell("Pala activada.");return;}
    if (/^empezar oleadas$|^empezar partida$/.test(command)) { click("#tdStart"); tell("He iniciado las oleadas."); return; }
    if (/^(pausar|reanudar) partida$|^pausar juego$|^reanudar juego$/.test(command)) { click("#tdPause"); tell("He actualizado el estado de la partida."); return; }
    if (/^reiniciar (la )?(partida|juego)$/.test(command)) { click("#tdReset"); tell("He reiniciado la partida."); return; }

    tell("No reconocí ese comando. Prueba «Menú», «Portada», «Abrir hotel», «Abrir asistente» o «Pausar partida».");
  }

  function stop({ message = "Control por voz desactivado.", show = true } = {}) {
    active = false;
    listening = false;
    finalizing = true;
    window.clearTimeout(restartTimer);
    restartTimer = 0;
    if (recognition) {
      recognition.onend = null;
      try { recognition.stop(); } catch { /* El reconocimiento ya puede estar detenido. */ }
      recognition = null;
    }
    finalizing = false;
    updateButton();
    if (show) announce(message);
  }

  function start() {
    if (!Recognition) {
      active = false;
      listening = false;
      updateButton();
      announce("Este navegador no admite reconocimiento de voz. Puedes seguir usando los controles visibles.");
      return;
    }
    if (isTextEntry(document.activeElement)) {
      active = false;
      listening = false;
      updateButton();
      announce("El control por voz no se ha activado porque el cursor está en un campo de texto. Termina de escribir y vuelve a pulsar Voz.");
      return;
    }
    active = true;
    finalizing = false;
    recognition = new Recognition();
    recognition.lang = "es-ES";
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => {
      listening = true;
      updateButton();
      announce("Control por voz activo. Escuchando comandos en español.");
    };
    recognition.onresult = (event) => {
      if (!active) return;
      if (isTextEntry(document.activeElement)) {
        stop({ message: "La escucha se detuvo al entrar en un campo de texto. Puedes escribir con normalidad.", show: true });
        return;
      }
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) runCommand(event.results[i][0].transcript);
      }
    };
    recognition.onerror = (event) => {
      if (finalizing) return;
      let message = "No se pudo iniciar el reconocimiento de voz. Puedes seguir usando los controles visibles.";
      if (event.error === "not-allowed" || event.error === "service-not-allowed") message = "El navegador no concedió permiso para usar el micrófono. Revisa sus permisos y vuelve a activarlo si quieres.";
      else if (event.error === "audio-capture") message = "No se encontró un micrófono disponible. Puedes seguir usando los controles visibles.";
      else if (event.error === "no-speech") message = "No detecté voz. El control por voz se ha desactivado; vuelve a pulsar Voz para intentarlo.";
      else if (event.error === "network") message = "El reconocimiento de voz no está disponible por la conexión o el servicio del navegador.";
      stop({ message, show: true });
    };
    recognition.onend = () => {
      listening = false;
      if (!active || finalizing) { updateButton(); return; }
      updateButton();
      restartTimer = window.setTimeout(() => {
        if (!active || !recognition) return;
        try { recognition.start(); }
        catch {
          stop({ message: "La escucha se detuvo. Pulsa Voz para volver a activarla.", show: true });
        }
      }, 350);
    };
    updateButton();
    try { recognition.start(); }
    catch {
      stop({ message: "No se pudo iniciar el micrófono. Comprueba los permisos del navegador y vuelve a intentarlo.", show: true });
    }
  }

  button.addEventListener("click", () => {
    if (active) stop();
    else start();
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden && active) stop({ message: "Control por voz detenido al cambiar de pestaña.", show: false }); });
  document.addEventListener("focusin", (event) => {
    if (active && isTextEntry(event.target)) stop({ message: "La escucha se detuvo al entrar en un campo de texto. Puedes escribir con normalidad.", show: true });
  });

  updateButton();
})();
