/* Lumina Browser Voice Dictation Module (Text + Speech + Photo Multimodal Input) */

function getRecognitionCtor() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

function appendSentence(target, addition) {
  const clean = String(addition || "").trim();
  if (!clean) return;
  const cur = target.value;
  const sep = !cur || /[\n。！？!?，,\s]$/.test(cur) ? "" : " ";
  target.value = `${cur}${sep}${clean}`;
  target.dispatchEvent(new Event("input", { bubbles: true }));
}

function createController({ button, target, statusEl, defaultLabel }) {
  if (!button || !target) return { stop: () => {} };

  let recognition = null;
  let active = false;
  let baseText = "";
  let committed = "";

  const setStatus = (msg) => {
    if (statusEl) {
      statusEl.textContent = msg || "";
      statusEl.hidden = !msg;
    }
  };

  const stop = () => {
    active = false;
    button.classList.remove("recording");
    button.setAttribute("aria-pressed", "false");
    button.textContent = defaultLabel;
    if (recognition) {
      try {
        recognition.onresult = null;
        recognition.onerror = null;
        recognition.onend = null;
        recognition.stop();
      } catch {}
      recognition = null;
    }
  };

  button.addEventListener("click", async () => {
    if (active) {
      stop();
      setStatus("语音听写已暂停，可直接整理成一段或接着编辑。");
      return;
    }

    if (typeof window.LUMINA_VOICE_TRANSCRIBER === "function") {
      try {
        button.classList.add("recording");
        button.setAttribute("aria-pressed", "true");
        button.textContent = "转写中…";
        setStatus("正在通过外接语音转写接口录入…");
        const transcript = await window.LUMINA_VOICE_TRANSCRIBER();
        if (transcript) appendSentence(target, transcript);
        setStatus("已完成语音转写。");
      } catch (err) {
        setStatus(err instanceof Error ? err.message : "语音转写失败。");
      } finally {
        stop();
      }
      return;
    }

    const Ctor = getRecognitionCtor();
    if (!Ctor) {
      setStatus("当前浏览器不支持 Web Speech 语音识别，建议使用 Chrome / Edge 或手动输入。");
      return;
    }

    try {
      const rec = new Ctor();
      rec.lang = "zh-CN";
      rec.continuous = true;
      rec.interimResults = true;
      baseText = target.value;
      committed = "";
      recognition = rec;
      active = true;

      button.classList.add("recording");
      button.setAttribute("aria-pressed", "true");
      button.textContent = "停止听写";
      setStatus("正在聆听（普通话 / 中文）… 说完后可点击「整理成一段」原句抽取。");

      rec.onresult = (event) => {
        let finalChunk = "";
        let interimChunk = "";
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const piece = event.results[i][0]?.transcript || "";
          if (event.results[i].isFinal) finalChunk += piece;
          else interimChunk += piece;
        }
        if (finalChunk) {
          const sep = committed || !baseText || /[\n。！？!?\s]$/.test(baseText) ? "" : " ";
          committed += (committed ? "" : sep) + finalChunk;
        }
        target.value = `${baseText}${committed}${interimChunk}`;
        target.dispatchEvent(new Event("input", { bubbles: true }));
        if (interimChunk) setStatus(`识别中：${interimChunk}`);
        else if (finalChunk) setStatus("已录入刚才那句，可继续说或停止。");
      };

      rec.onerror = (event) => {
        const map = {
          "not-allowed": "未获得麦克风权限，请在浏览器地址栏允许访问麦克风。",
          "no-speech": "未检测到语音输入，请靠近麦克风再试。",
          "audio-capture": "未检测到可用的麦克风设备。",
          network: "语音识别服务暂不可达，请检查网络后重试。",
        };
        setStatus(map[event.error] || `语音听写中断（${event.error || "unknown"}）。`);
        stop();
      };

      rec.onend = () => {
        if (active) {
          stop();
          setStatus("语音听写已结束。");
        }
      };

      rec.start();
    } catch (err) {
      stop();
      setStatus(err instanceof Error ? err.message : "无法启动麦克风听写。");
    }
  });

  return { stop };
}

function initVoiceInput() {
  const writeCtrl = createController({
    button: document.getElementById("tVoiceBtn"),
    target: document.getElementById("tNote"),
    statusEl: document.getElementById("tVoiceStatus"),
    defaultLabel: "语音口述",
  });
  const talkCtrl = createController({
    button: document.getElementById("tTalkVoiceBtn"),
    target: document.getElementById("tAnswer"),
    statusEl: document.getElementById("tTalkVoiceStatus"),
    defaultLabel: "语音接着说",
  });

  const stopAll = () => {
    writeCtrl.stop();
    talkCtrl.stop();
  };

  for (const id of ["closeText", "tSend", "tSendAnswer", "tIntegrate"]) {
    document.getElementById(id)?.addEventListener("click", stopAll);
  }

  const sheet = document.getElementById("sheetText");
  if (sheet) {
    new MutationObserver(() => {
      if (sheet.hidden) stopAll();
    }).observe(sheet, { attributes: true, attributeFilter: ["hidden"] });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initVoiceInput, { once: true });
} else {
  initVoiceInput();
}
