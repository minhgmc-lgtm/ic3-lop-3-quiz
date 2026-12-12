import React, { useState, useMemo, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  XCircle,
  Sparkles,
  Lightbulb,
  ArrowRight,
  RotateCcw,
  Clock,
  BookOpen,
  Volume2,
  Flame
} from 'lucide-react';
import { QUESTION_PAGES } from '../data/questions';
import QuestionIllustration from './QuestionIllustration';
import TipIllustration from './TipIllustration';
import {
  startQuestionMusic,
  stopQuestionMusic,
  playTickWarning,
  playSuccessSound,
  playTryAgainSound,
  speakVietnamese,
  stopSpeaking
} from '../utils/sound';

const QUESTION_TIME_SECONDS = 45;

const PAIR_COLORS = [
  { bg: '#DBEAFE', border: '#3B82F6', text: '#1E40AF', badge: '1' },
  { bg: '#FEF3C7', border: '#F59E0B', text: '#92400E', badge: '2' },
  { bg: '#D1FAE5', border: '#10B981', text: '#065F46', badge: '3' },
  { bg: '#FCE7F3', border: '#EC4899', text: '#9D174D', badge: '4' },
  { bg: '#EDE9FE', border: '#8B5CF6', text: '#5B21B6', badge: '5' }
];

function shuffleWithSeed(arr, seedStr) {
  const copy = [...arr];
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = (hash * 31 + seedStr.charCodeAt(i)) % 100000;
  }
  for (let i = copy.length - 1; i > 0; i--) {
    hash = (hash * 9301 + 49297) % 233280;
    const j = hash % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function QuizCard({
  question,
  onAnswerSubmit,
  onNext,
  isLast,
  soundOn,
  timedMode = true,
  combo = 0
}) {
  const [selectedSingle, setSelectedSingle] = useState(null);
  const [selectedMulti, setSelectedMulti] = useState([]);
  const [yesNoAnswers, setYesNoAnswers] = useState({});
  const [activeLeft, setActiveLeft] = useState(null);
  const [matches, setMatches] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_SECONDS);
  const [timedOut, setTimedOut] = useState(false);
  const [speakingTarget, setSpeakingTarget] = useState(null);
  const [ttsNotice, setTtsNotice] = useState('');

  const pageLabel = QUESTION_PAGES[question.id] || 'Đề cương IC3';

  const shuffledRights = useMemo(() => {
    if (question.type !== 'matching') return [];
    return shuffleWithSeed(
      question.pairs.map((p) => ({ id: p.id, text: p.right })),
      question.id
    );
  }, [question]);

  useEffect(() => {
    setSelectedSingle(null);
    setSelectedMulti([]);
    setYesNoAnswers({});
    setActiveLeft(null);
    setMatches({});
    setSubmitted(false);
    setIsCorrect(false);
    setTimeLeft(QUESTION_TIME_SECONDS);
    setTimedOut(false);
    setSpeakingTarget(null);
    setTtsNotice('');
    stopSpeaking();
    return () => stopSpeaking();
  }, [question.id]);

  useEffect(() => {
    if (submitted || !soundOn || !timedMode) {
      stopQuestionMusic();
      return;
    }
    startQuestionMusic();
    return () => stopQuestionMusic();
  }, [question.id, submitted, soundOn, timedMode]);

  useEffect(() => {
    if (submitted || !timedMode) return;
    if (timeLeft <= 0) {
      stopQuestionMusic();
      playTryAgainSound();
      setTimedOut(true);
      setIsCorrect(false);
      setSubmitted(true);
      onAnswerSubmit(question.id, false);
      return;
    }
    if (timeLeft <= 10) {
      playTickWarning();
    }
    const timerId = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timerId);
  }, [submitted, timedMode, timeLeft, question.id, onAnswerSubmit]);

  const canSubmit = () => {
    if (question.type === 'single') return selectedSingle !== null;
    if (question.type === 'multi') return selectedMulti.length > 0;
    if (question.type === 'yesno') {
      return Object.keys(yesNoAnswers).length === question.statements.length;
    }
    if (question.type === 'matching') {
      return Object.keys(matches).length === question.pairs.length;
    }
    return false;
  };

  const handleCheck = () => {
    if (!canSubmit() || submitted) return;
    let correct = false;

    if (question.type === 'single') {
      const opt = question.options.find((o) => o.id === selectedSingle);
      correct = Boolean(opt?.correct);
    } else if (question.type === 'multi') {
      const correctIds = question.options.filter((o) => o.correct).map((o) => o.id).sort();
      const userIds = [...selectedMulti].sort();
      correct =
        correctIds.length === userIds.length &&
        correctIds.every((id, idx) => id === userIds[idx]);
    } else if (question.type === 'yesno') {
      correct = question.statements.every((s) => yesNoAnswers[s.id] === s.answer);
    } else if (question.type === 'matching') {
      correct = question.pairs.every((p) => matches[p.id] === p.id);
    }

    setIsCorrect(correct);
    setSubmitted(true);
    onAnswerSubmit(question.id, correct);

    if (correct) {
      playSuccessSound();
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.7 }
      });
    } else {
      playTryAgainSound();
    }
  };

  const toggleMulti = (id) => {
    if (submitted) return;
    setSelectedMulti((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleMatchRightClick = (rightId) => {
    if (submitted || !activeLeft) return;
    setMatches((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (next[k] === rightId) delete next[k];
      });
      next[activeLeft] = rightId;
      return next;
    });
    setActiveLeft(null);
  };

  const getTypeBadge = () => {
    switch (question.type) {
      case 'single':
        return 'Chọn 1 đáp án đúng';
      case 'multi':
        return 'Chọn NHIỀU đáp án đúng';
      case 'yesno':
        return 'Đúng (Yes) hay Sai (No)';
      case 'matching':
        return 'Nối cặp phù hợp';
      default:
        return '';
    }
  };

  const getCorrectAnswerLines = () => {
    if (question.type === 'single' || question.type === 'multi') {
      return question.options.filter((o) => o.correct).map((o) => o.text);
    }
    if (question.type === 'yesno') {
      return question.statements.map(
        (s) => `${s.text} → ${s.answer ? 'Đúng (Yes)' : 'Sai (No)'}`
      );
    }
    if (question.type === 'matching') {
      return question.pairs.map((p) => `${p.left} → ${p.right}`);
    }
    return [];
  };

  const handleSpeak = (target, text) => {
    setTtsNotice('');
    if (speakingTarget === target) {
      stopSpeaking();
      setSpeakingTarget(null);
      return;
    }
    speakVietnamese(text, (isPlaying, errorMsg) => {
      setSpeakingTarget(isPlaying ? target : null);
      if (errorMsg) setTtsNotice(errorMsg);
    });
  };

  return (
    <div className="quiz-card">
      <div className="quiz-card-top">
        <div className="quiz-badges-left">
          <span className="pill-badge part-badge">
            Phần {question.part} • Chủ đề {String(question.topicNum).padStart(2, '0')}
          </span>
          <span className="pill-badge page-badge" title="Vị trí trong đề cương ôn tập">
            <BookOpen size={13} /> Đề cương: {pageLabel}
          </span>
          <span className="pill-badge type-badge">{getTypeBadge()}</span>
        </div>

        <div className="quiz-badges-right">
          {combo >= 2 && (
            <div className="combo-pill">
              <Flame size={15} fill="#F97316" color="#EA580C" />
              <span>Combo x{combo}!</span>
            </div>
          )}

          {timedMode ? (
            <div
              className={`timer-pill ${
                submitted
                  ? 'timer-done'
                  : timeLeft <= 10
                  ? 'timer-danger'
                  : timeLeft <= 20
                  ? 'timer-warn'
                  : 'timer-ok'
              }`}
            >
              <Clock size={15} />
              <span>{submitted ? 'Đã dừng' : `${timeLeft}s`}</span>
            </div>
          ) : (
            <div className="timer-pill timer-done">
              <Clock size={15} />
              <span>Không giới hạn giờ</span>
            </div>
          )}
        </div>
      </div>

      {timedMode && (
        <div className="timer-bar-track">
          <div
            className={`timer-bar-fill ${
              timeLeft <= 10 ? 'danger' : timeLeft <= 20 ? 'warn' : ''
            }`}
            style={{ width: `${(timeLeft / QUESTION_TIME_SECONDS) * 100}%` }}
          />
        </div>
      )}

      <div className="quiz-illustration-wrap">
        <QuestionIllustration
          illustrationId={question.illustrationId}
          category={question.category}
        />
      </div>

      <div className="question-text-row">
        <h2 className="quiz-question-text">{question.question}</h2>
        <button
          type="button"
          className={`speak-btn ${speakingTarget === 'question' ? 'speaking' : ''}`}
          onClick={() => handleSpeak('question', question.question)}
          title="Nghe đọc câu hỏi"
        >
          <Volume2 size={18} />
          {speakingTarget === 'question' ? 'Dừng đọc' : 'Nghe đọc'}
        </button>
      </div>
      {ttsNotice && <div className="tts-notice">{ttsNotice}</div>}

      {/* SINGLE CHOICE */}
      {question.type === 'single' && (
        <div className="options-list">
          {question.options.map((opt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const isSelected = selectedSingle === opt.id;
            let stateClass = '';
            if (submitted) {
              if (opt.correct) stateClass = 'option-correct';
              else if (isSelected) stateClass = 'option-wrong';
            } else if (isSelected) {
              stateClass = 'option-selected';
            }
            return (
              <button
                key={opt.id}
                type="button"
                className={`option-btn ${stateClass}`}
                onClick={() => !submitted && setSelectedSingle(opt.id)}
                disabled={submitted}
              >
                <span className="option-letter">{letter}</span>
                <span className="option-text">{opt.text}</span>
                {submitted && opt.correct && <CheckCircle2 className="status-icon ok" size={22} />}
                {submitted && !opt.correct && isSelected && (
                  <XCircle className="status-icon bad" size={22} />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* MULTI CHOICE */}
      {question.type === 'multi' && (
        <div className="options-list">
          {question.options.map((opt) => {
            const isSelected = selectedMulti.includes(opt.id);
            let stateClass = '';
            if (submitted) {
              if (opt.correct) stateClass = 'option-correct';
              else if (isSelected) stateClass = 'option-wrong';
            } else if (isSelected) {
              stateClass = 'option-selected';
            }
            return (
              <button
                key={opt.id}
                type="button"
                className={`option-btn ${stateClass}`}
                onClick={() => toggleMulti(opt.id)}
                disabled={submitted}
              >
                <span className={`checkbox-box ${isSelected ? 'checked' : ''}`}>
                  {isSelected ? '✓' : ''}
                </span>
                <span className="option-text">{opt.text}</span>
                {submitted && opt.correct && <CheckCircle2 className="status-icon ok" size={22} />}
                {submitted && !opt.correct && isSelected && (
                  <XCircle className="status-icon bad" size={22} />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* YES / NO TABLE */}
      {question.type === 'yesno' && (
        <div className="yesno-list">
          {question.statements.map((st) => {
            const val = yesNoAnswers[st.id];
            const rowCorrect = submitted ? val === st.answer : null;
            return (
              <div
                key={st.id}
                className={`yesno-row ${
                  submitted ? (rowCorrect ? 'row-ok' : 'row-bad') : ''
                }`}
              >
                <div className="yesno-statement">{st.text}</div>
                <div className="yesno-actions">
                  <button
                    type="button"
                    className={`yn-btn yes ${val === true ? 'active' : ''} ${
                      submitted && st.answer === true ? 'reveal-correct' : ''
                    }`}
                    onClick={() =>
                      !submitted && setYesNoAnswers((prev) => ({ ...prev, [st.id]: true }))
                    }
                    disabled={submitted}
                  >
                    Đúng (Yes)
                  </button>
                  <button
                    type="button"
                    className={`yn-btn no ${val === false ? 'active' : ''} ${
                      submitted && st.answer === false ? 'reveal-correct' : ''
                    }`}
                    onClick={() =>
                      !submitted && setYesNoAnswers((prev) => ({ ...prev, [st.id]: false }))
                    }
                    disabled={submitted}
                  >
                    Sai (No)
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MATCHING */}
      {question.type === 'matching' && (
        <div className="matching-wrap">
          <p className="matching-hint">
            👉 Bước 1: Bấm vào một ô <b>bên trái</b>. Bước 2: Bấm vào ô giải thích <b>bên phải</b> để nối cặp!
          </p>
          <div className="matching-grid">
            <div className="matching-col">
              {question.pairs.map((p, idx) => {
                const color = PAIR_COLORS[idx % PAIR_COLORS.length];
                const isPaired = Boolean(matches[p.id]);
                const isActive = activeLeft === p.id;
                const pairOk = submitted ? matches[p.id] === p.id : null;
                return (
                  <button
                    key={p.id}
                    type="button"
                    className={`match-card left ${isActive ? 'active' : ''} ${
                      submitted ? (pairOk ? 'match-ok' : 'match-bad') : ''
                    }`}
                    style={
                      isPaired || isActive
                        ? { backgroundColor: color.bg, borderColor: color.border, color: color.text }
                        : {}
                    }
                    onClick={() => !submitted && setActiveLeft(p.id)}
                    disabled={submitted}
                  >
                    <span
                      className="pair-badge"
                      style={{ backgroundColor: color.border, color: '#fff' }}
                    >
                      {color.badge}
                    </span>
                    <span>{p.left}</span>
                  </button>
                );
              })}
            </div>
            <div className="matching-col">
              {shuffledRights.map((r) => {
                const pairedLeftIndex = question.pairs.findIndex((p) => matches[p.id] === r.id);
                const color =
                  pairedLeftIndex >= 0
                    ? PAIR_COLORS[pairedLeftIndex % PAIR_COLORS.length]
                    : null;
                const correctPairIndex = question.pairs.findIndex((p) => p.id === r.id);
                return (
                  <button
                    key={r.id}
                    type="button"
                    className={`match-card right ${activeLeft ? 'awaiting' : ''}`}
                    style={
                      color
                        ? { backgroundColor: color.bg, borderColor: color.border, color: color.text }
                        : {}
                    }
                    onClick={() => handleMatchRightClick(r.id)}
                    disabled={submitted}
                  >
                    {color && (
                      <span
                        className="pair-badge"
                        style={{ backgroundColor: color.border, color: '#fff' }}
                      >
                        {color.badge}
                      </span>
                    )}
                    <span>{r.text}</span>
                    {submitted && (
                      <span className="match-answer-tag">
                        Đáp án đúng: #{correctPairIndex + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          {!submitted && Object.keys(matches).length > 0 && (
            <button
              type="button"
              className="reset-match-btn"
              onClick={() => {
                setMatches({});
                setActiveLeft(null);
              }}
            >
              <RotateCcw size={15} /> Nối lại từ đầu
            </button>
          )}
        </div>
      )}

      {/* SUBMIT / CHECK */}
      {!submitted && (
        <div className="quiz-actions">
          <button
            type="button"
            className="primary-btn check-btn"
            disabled={!canSubmit()}
            onClick={handleCheck}
          >
            <Sparkles size={20} /> Kiểm tra đáp án
          </button>
        </div>
      )}

      {/* EXPLANATION PANEL */}
      {submitted && (
        <div className={`explanation-box ${isCorrect ? 'exp-ok' : 'exp-oops'}`}>
          <div className="exp-header">
            <img src="/images/mascot.jpg" alt="Cú Bi Bi" className="exp-mascot" />
            <div>
              <h3 className="exp-title">
                {timedOut
                  ? '⏰ Hết thời gian 45 giây rồi! Đáp án đúng và giải thích cho bé nè:'
                  : isCorrect
                  ? '🌟 Tuyệt vời! Bé trả lời chính xác rồi!'
                  : '💡 Gần đúng rồi! Cùng cô Cú Bi Bi xem đáp án đúng và giải thích nhé:'}
              </h3>

              {!isCorrect && (
                <div className="exp-correct-box">
                  <div className="exp-correct-label">✅ Đáp án đúng:</div>
                  <ul className="exp-correct-list">
                    {getCorrectAnswerLines().map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="exp-body">{question.explanation}</p>
              <div className="exp-meta-row">
                <p className="exp-page-note">
                  📖 <b>Tham khảo lại trong đề cương:</b> Phần {question.part} – Chủ đề{' '}
                  {String(question.topicNum).padStart(2, '0')} ({pageLabel})
                </p>
                <button
                  type="button"
                  className={`speak-btn small ${speakingTarget === 'explanation' ? 'speaking' : ''}`}
                  onClick={() =>
                    handleSpeak(
                      'explanation',
                      `${question.explanation}. Mẹo ghi nhớ: ${question.tip || ''}`
                    )
                  }
                >
                  <Volume2 size={15} />
                  {speakingTarget === 'explanation' ? 'Dừng đọc' : 'Nghe giải thích'}
                </button>
              </div>
            </div>
          </div>

          {question.tip && (
            <div className="exp-tip">
              <TipIllustration questionId={question.id} category={question.category} />
              <div className="exp-tip-content">
                <Lightbulb size={18} className="exp-tip-icon" />
                <span>
                  <b>Mẹo ghi nhớ:</b> {question.tip}
                </span>
              </div>
            </div>
          )}

          <div className="quiz-actions">
            <button type="button" className="primary-btn next-btn" onClick={onNext}>
              {isLast ? 'Xem bảng thành tích 🏆' : 'Câu tiếp theo'} <ArrowRight size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
