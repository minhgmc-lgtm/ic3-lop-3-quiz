// Web Audio API synthesizer + Vietnamese TTS helper for Grade 3 kids

let audioCtx = null;
let bgIntervalId = null;
let noteIndex = 0;
let soundEnabled = true;
let isSpeakingPaused = false;
let currentAudio = null;
let cachedVoices = [];

function loadVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  cachedVoices = window.speechSynthesis.getVoices() || [];
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    loadVoices();
  };
}

function getVietnameseVoice() {
  const voices = cachedVoices.length > 0 ? cachedVoices : loadVoices();
  const viVoices = voices.filter((v) => {
    const lang = (v.lang || '').toLowerCase();
    const name = (v.name || '').toLowerCase();
    return lang.startsWith('vi') || name.includes('vietnam') || name.includes('tiếng việt');
  });
  if (viVoices.length === 0) return null;

  // Prefer natural/online Microsoft or Google Vietnamese voices
  return (
    viVoices.find((v) => v.name.toLowerCase().includes('hoaimy')) ||
    viVoices.find((v) => v.name.toLowerCase().includes('natural')) ||
    viVoices.find((v) => v.name.toLowerCase().includes('google')) ||
    viVoices[0]
  );
}

function cleanTextForVietnameseSpeech(rawText) {
  if (!rawText) return '';
  return rawText
    // Remove emojis & pictographs
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    // Replace common symbols with natural spoken words
    .replace(/Ctrl\s*\+\s*D/gi, 'Cờ trôn Đê')
    .replace(/Alt\s*\+\s*F4/gi, 'An Ép bốn')
    .replace(/Shift\s*\+\s*Enter/gi, 'Síp En tơ')
    .replace(/→/g, ' nối với ')
    .replace(/\//g, ' hoặc ')
    .replace(/•/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled() {
  return soundEnabled;
}

export function setSoundEnabled(enabled) {
  soundEnabled = enabled;
  if (!enabled) {
    stopQuestionMusic();
    stopSpeaking();
  }
}

function playTone(freq, duration, type = 'sine', volume = 0.08, delay = 0) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

const MELODY_NOTES = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 659.25, 523.25, 392.0,
  523.25, 659.25, 880.0, 783.99,
  659.25, 587.33, 523.25, 0
];

export function startQuestionMusic() {
  stopQuestionMusic();
  if (!soundEnabled) return;

  noteIndex = 0;
  const playNextNote = () => {
    if (!soundEnabled || isSpeakingPaused) return;
    const freq = MELODY_NOTES[noteIndex % MELODY_NOTES.length];
    if (freq > 0) {
      playTone(freq, 0.28, 'triangle', 0.04);
    }
    noteIndex += 1;
  };

  playNextNote();
  bgIntervalId = setInterval(playNextNote, 420);
}

export function stopQuestionMusic() {
  if (bgIntervalId !== null) {
    clearInterval(bgIntervalId);
    bgIntervalId = null;
  }
}

export function playTickWarning() {
  if (!soundEnabled || isSpeakingPaused) return;
  playTone(987.77, 0.07, 'sine', 0.035);
}

export function playSuccessSound() {
  stopQuestionMusic();
  if (!soundEnabled) return;
  playTone(523.25, 0.16, 'triangle', 0.14, 0);
  playTone(659.25, 0.16, 'triangle', 0.14, 0.1);
  playTone(783.99, 0.18, 'triangle', 0.15, 0.2);
  playTone(1046.5, 0.45, 'triangle', 0.18, 0.3);
  playTone(1318.5, 0.35, 'sine', 0.1, 0.38);
}

export function playTryAgainSound() {
  stopQuestionMusic();
  if (!soundEnabled) return;
  playTone(392.0, 0.18, 'sine', 0.09, 0);
  playTone(329.63, 0.28, 'sine', 0.09, 0.16);
}

export function playVictorySound() {
  stopQuestionMusic();
  if (!soundEnabled) return;
  const fanfare = [
    { f: 523.25, d: 0.15, t: 0 },
    { f: 659.25, d: 0.15, t: 0.12 },
    { f: 783.99, d: 0.15, t: 0.24 },
    { f: 1046.5, d: 0.25, t: 0.36 },
    { f: 783.99, d: 0.15, t: 0.56 },
    { f: 1046.5, d: 0.55, t: 0.7 }
  ];
  fanfare.forEach((n) => playTone(n.f, n.d, 'triangle', 0.16, n.t));
}

function splitIntoChunks(text, maxLen = 180) {
  const words = text.split(' ');
  const chunks = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length > maxLen) {
      if (current) chunks.push(current.trim());
      current = w;
    } else {
      current = (current + ' ' + w).trim();
    }
  }
  if (current) chunks.push(current.trim());
  return chunks;
}

function speakWithBrowserVoice(cleanText, onStateChange) {
  const viVoice = getVietnameseVoice();
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      const utterance = new SpeechSynthesisUtterance(cleanText);
      if (viVoice) {
        utterance.voice = viVoice;
      }
      utterance.lang = viVoice?.lang || 'vi-VN';
      utterance.rate = 0.95;
      utterance.pitch = 1.02;

      isSpeakingPaused = true;
      onStateChange?.(true);

      utterance.onend = () => {
        isSpeakingPaused = false;
        onStateChange?.(false);
      };
      utterance.onerror = () => {
        isSpeakingPaused = false;
        onStateChange?.(false, 'Trình duyệt chưa hỗ trợ đọc Tiếng Việt.');
      };

      window.speechSynthesis.speak(utterance);
      return true;
    } catch {
      isSpeakingPaused = false;
    }
  }
  return false;
}

function playFallbackAudioTTS(cleanText, onStateChange) {
  const chunks = splitIntoChunks(cleanText, 160);
  let idx = 0;

  if (!currentAudio) {
    currentAudio = new Audio();
  }
  const audio = currentAudio;

  const fallbackToBrowser = () => {
    if (!speakWithBrowserVoice(cleanText, onStateChange)) {
      isSpeakingPaused = false;
      onStateChange?.(false, 'Không phát được giọng đọc. Bé kiểm tra lại kết nối mạng nhé!');
    }
  };

  const playNextChunk = () => {
    if (idx >= chunks.length) {
      isSpeakingPaused = false;
      onStateChange?.(false);
      return;
    }
    const q = encodeURIComponent(chunks[idx]);
    audio.src = `/api/tts?q=${q}`;

    audio.onended = () => {
      idx += 1;
      playNextChunk();
    };
    audio.onerror = () => {
      fallbackToBrowser();
    };
    audio.play().catch((err) => {
      if (err?.name === 'AbortError') return;
      // Always try browser SpeechSynthesis fallback before showing any error
      if (speakWithBrowserVoice(cleanText, onStateChange)) {
        return;
      }
      isSpeakingPaused = false;
      onStateChange?.(
        false,
        `Không phát được giọng đọc (${err?.name || 'Error'}). Bé thử bấm lại nút Nghe đọc nhé!`
      );
    });
  };

  isSpeakingPaused = true;
  onStateChange?.(true);
  playNextChunk();
}

export function speakVietnamese(rawText, onStateChange) {
  stopSpeaking();
  const cleanText = cleanTextForVietnameseSpeech(rawText);
  if (!cleanText) return;

  // Use same-origin /api/tts proxy so Coc Coc & all browsers get a clear natural Vietnamese voice
  playFallbackAudioTTS(cleanText, onStateChange);
}

export function stopSpeaking() {
  isSpeakingPaused = false;
  if (currentAudio) {
    try {
      currentAudio.onended = null;
      currentAudio.onerror = null;
      currentAudio.pause();
      currentAudio.removeAttribute('src');
    } catch {
      // ignore
    }
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}
