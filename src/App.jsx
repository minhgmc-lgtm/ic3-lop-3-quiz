import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  Star,
  Trophy,
  BookOpen,
  Play,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Sparkles,
  Award,
  Volume2,
  VolumeX,
  Clock,
  Sprout,
  NotebookPen,
  Printer,
  Flame
} from 'lucide-react';
import { CATEGORIES, QUESTIONS, QUESTION_PAGES } from './data/questions';
import QuizCard from './components/QuizCard';
import { setSoundEnabled, stopQuestionMusic, playVictorySound } from './utils/sound';

const STORAGE_KEY = 'ic3_grade3_mastered_v1';
const MISTAKES_KEY = 'ic3_grade3_mistakes_v1';
const STUDENT_NAME_KEY = 'ic3_grade3_student_name_v1';

const BADGES = [
  {
    id: 'starter',
    icon: '🌟',
    title: 'Tân binh Khám phá',
    desc: 'Trả lời đúng câu đầu tiên',
    check: (mastered) => mastered.length >= 1
  },
  {
    id: 'devices',
    icon: '💻',
    title: 'Thợ máy Nhí',
    desc: 'Hoàn thành chủ đề Thiết bị',
    check: (mastered) =>
      QUESTIONS.filter((q) => q.category === 'devices').every((q) => mastered.includes(q.id))
  },
  {
    id: 'internet',
    icon: '🌐',
    title: 'Thám tử Internet',
    desc: 'Hoàn thành chủ đề Internet',
    check: (mastered) =>
      QUESTIONS.filter((q) => q.category === 'internet').every((q) => mastered.includes(q.id))
  },
  {
    id: 'safety',
    icon: '🛡️',
    title: 'Hiệp sĩ An toàn số',
    desc: 'Hoàn thành chủ đề An toàn số',
    check: (mastered) =>
      QUESTIONS.filter((q) => q.category === 'safety').every((q) => mastered.includes(q.id))
  },
  {
    id: 'communication',
    icon: '💌',
    title: 'Sứ giả Giao tiếp',
    desc: 'Hoàn thành chủ đề Giao tiếp',
    check: (mastered) =>
      QUESTIONS.filter((q) => q.category === 'communication').every((q) => mastered.includes(q.id))
  },
  {
    id: 'master',
    icon: '👑',
    title: 'Siêu sao IC3 Lớp 3',
    desc: 'Chinh phục đủ 47/47 câu',
    check: (mastered) => mastered.length >= QUESTIONS.length
  }
];

export default function App() {
  const [screen, setScreen] = useState('home'); // 'home' | 'quiz' | 'result'
  const [quizTitle, setQuizTitle] = useState('');
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState([]); // [{ id, correct }]
  const [soundOn, setSoundOn] = useState(true);
  const [timedMode, setTimedMode] = useState(true);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [studentName, setStudentName] = useState(() => {
    try {
      return localStorage.getItem(STUDENT_NAME_KEY) || '';
    } catch {
      return '';
    }
  });

  const [masteredIds, setMasteredIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [mistakeIds, setMistakeIds] = useState(() => {
    try {
      const saved = localStorage.getItem(MISTAKES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(masteredIds));
    } catch {
      // ignore
    }
  }, [masteredIds]);

  useEffect(() => {
    try {
      localStorage.setItem(MISTAKES_KEY, JSON.stringify(mistakeIds));
    } catch {
      // ignore
    }
  }, [mistakeIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STUDENT_NAME_KEY, studentName);
    } catch {
      // ignore
    }
  }, [studentName]);

  const toggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      setSoundEnabled(next);
      return next;
    });
  };

  const goHome = () => {
    stopQuestionMusic();
    setScreen('home');
  };

  const startQuiz = (questionsList, title) => {
    setQuizQuestions(questionsList);
    setQuizTitle(title);
    setCurrentIndex(0);
    setResults([]);
    setCombo(0);
    setBestCombo(0);
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startCategory = (cat) => {
    const list =
      cat.id === 'all'
        ? QUESTIONS
        : QUESTIONS.filter((q) => q.category === cat.id);
    startQuiz(list, cat.name);
  };

  const startPart = (partNum) => {
    const list = QUESTIONS.filter((q) => q.part === partNum);
    startQuiz(list, `Kiến thức nền tảng - Phần ${partNum} (${list.length} câu)`);
  };

  const startRandom10 = () => {
    const shuffled = [...QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 10);
    startQuiz(shuffled, 'Thử thách nhanh 10 câu');
  };

  const startMistakesReview = () => {
    const list = QUESTIONS.filter((q) => mistakeIds.includes(q.id));
    if (list.length > 0) {
      startQuiz(list, `Sổ tay ôn lại (${list.length} câu cần nhớ)`);
    }
  };

  const handleAnswerSubmit = useCallback((questionId, correct) => {
    setResults((prev) => [...prev, { id: questionId, correct }]);
    if (correct) {
      setCombo((prev) => {
        const next = prev + 1;
        setBestCombo((best) => Math.max(best, next));
        return next;
      });
      setMasteredIds((prev) => (prev.includes(questionId) ? prev : [...prev, questionId]));
      setMistakeIds((prev) => prev.filter((id) => id !== questionId));
    } else {
      setCombo(0);
      setMistakeIds((prev) => (prev.includes(questionId) ? prev : [...prev, questionId]));
    }
  }, []);

  const handleNext = () => {
    if (currentIndex + 1 < quizQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      stopQuestionMusic();
      playVictorySound();
      setScreen('result');
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 }
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const correctCount = results.filter((r) => r.correct).length;
  const accuracyPct = Math.round((correctCount / Math.max(quizQuestions.length, 1)) * 100);

  return (
    <div className="app-shell">
      {/* Top Navbar */}
      <header className="top-bar no-print">
        <div className="top-bar-inner">
          <button type="button" className="brand-btn" onClick={goHome}>
            <img src="/images/mascot.jpg" alt="Bi Bi" className="brand-avatar" />
            <div>
              <span className="brand-title">IC3 Lớp 3 Vui Nhộn</span>
              <span className="brand-sub">Học mà chơi cùng Cú Bi Bi</span>
            </div>
          </button>

          <div className="top-bar-right">
            <button
              type="button"
              className={`sound-toggle-btn ${soundOn ? 'on' : 'off'}`}
              onClick={toggleSound}
              title={soundOn ? 'Tắt nhạc & âm thanh' : 'Bật nhạc & âm thanh'}
            >
              {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
              <span>{soundOn ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}</span>
            </button>

            <div className="progress-pill">
              <Star size={18} fill="#FBBF24" color="#D97706" />
              <span>
                Đã chinh phục: <b>{masteredIds.length}/{QUESTIONS.length}</b> câu
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="main-content">
        {/* HOME SCREEN */}
        {screen === 'home' && (
          <div className="home-container">
            <section className="hero-card">
              <div className="hero-text">
                <span className="hero-badge">🎓 Dành riêng cho học sinh lớp 3</span>
                <h1>Ôn tập Trắc nghiệm IC3 thật vui!</h1>
                <p>
                  Trọn bộ <b>47 chủ đề</b> Phần 1 & Phần 2 có <b>hình minh họa</b> sinh động,{' '}
                  <b>giọng đọc tiếng Việt</b> và <b>giải thích dễ hiểu</b> giúp bé nhớ bài ngay.
                </p>

                {/* Mode selector */}
                <div className="mode-switch-row">
                  <span className="mode-label">Chế độ:</span>
                  <button
                    type="button"
                    className={`mode-pill ${timedMode ? 'active' : ''}`}
                    onClick={() => setTimedMode(true)}
                  >
                    <Clock size={15} /> Thử thách 45s
                  </button>
                  <button
                    type="button"
                    className={`mode-pill ${!timedMode ? 'active' : ''}`}
                    onClick={() => setTimedMode(false)}
                  >
                    <Sprout size={15} /> Học từ từ (không giờ)
                  </button>
                </div>

                <div className="hero-actions">
                  <button type="button" className="primary-btn" onClick={startRandom10}>
                    <Play size={20} fill="currentColor" /> Thi thử 10 câu ngay
                  </button>
                  <button type="button" className="secondary-btn" onClick={() => startPart(1)}>
                    <BookOpen size={18} /> Phần 1 (30 câu)
                  </button>
                  <button type="button" className="secondary-btn" onClick={() => startPart(2)}>
                    <BookOpen size={18} /> Phần 2 (17 câu)
                  </button>
                  {mistakeIds.length > 0 && (
                    <button
                      type="button"
                      className="mistake-btn"
                      onClick={startMistakesReview}
                    >
                      <NotebookPen size={18} /> Ôn lại {mistakeIds.length} câu cần nhớ
                    </button>
                  )}
                </div>
              </div>
              <div className="hero-art">
                <img src="/images/mascot.jpg" alt="Cú Bi Bi" className="hero-mascot" />
              </div>
            </section>

            {/* BADGES CABINET */}
            <section className="badges-section">
              <div className="section-heading">
                <h2>
                  <Award size={22} color="#D97706" /> Tủ Huy Hiệu của bé
                </h2>
              </div>
              <div className="badges-grid">
                {BADGES.map((b) => {
                  const unlocked = b.check(masteredIds);
                  return (
                    <div
                      key={b.id}
                      className={`badge-card ${unlocked ? 'unlocked' : 'locked'}`}
                    >
                      <span className="badge-emoji">{b.icon}</span>
                      <div>
                        <div className="badge-title">{b.title}</div>
                        <div className="badge-desc">{b.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="categories-section">
              <div className="section-heading">
                <h2>
                  <Sparkles size={22} color="#6366F1" /> Chọn chủ đề bé muốn ôn tập
                </h2>
                {(masteredIds.length > 0 || mistakeIds.length > 0) && (
                  <button
                    type="button"
                    className="clear-progress-btn"
                    onClick={() => {
                      setMasteredIds([]);
                      setMistakeIds([]);
                    }}
                  >
                    <RotateCcw size={14} /> Đặt lại tiến độ
                  </button>
                )}
              </div>

              <div className="categories-grid">
                {CATEGORIES.map((cat) => {
                  const list =
                    cat.id === 'all'
                      ? QUESTIONS
                      : QUESTIONS.filter((q) => q.category === cat.id);
                  const doneCount = list.filter((q) => masteredIds.includes(q.id)).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      className="category-card"
                      style={{ '--cat-color': cat.color, '--cat-bg': cat.bg }}
                      onClick={() => startCategory(cat)}
                    >
                      <div className="cat-img-wrap">
                        <img src={cat.image} alt={cat.name} className="cat-img" />
                      </div>
                      <div className="cat-body">
                        <div className="cat-top-row">
                          <span className="cat-count">{list.length} câu hỏi</span>
                          <span className="cat-done">
                            ⭐ {doneCount}/{list.length}
                          </span>
                        </div>
                        <h3>{cat.name}</h3>
                        <p>{cat.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* QUIZ SCREEN */}
        {screen === 'quiz' && quizQuestions[currentIndex] && (
          <div className="quiz-container">
            <div className="quiz-header-bar">
              <button type="button" className="back-btn" onClick={goHome}>
                <ArrowLeft size={18} /> Trang chủ
              </button>
              <div className="quiz-title-label">{quizTitle}</div>
              <div className="quiz-score-pill">
                <Star size={16} fill="#FBBF24" color="#D97706" />
                <span>
                  {correctCount} / {quizQuestions.length}
                </span>
              </div>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${((currentIndex + 1) / quizQuestions.length) * 100}%`
                }}
              />
            </div>
            <div className="progress-caption">
              Câu {currentIndex + 1} / {quizQuestions.length}
            </div>

            <QuizCard
              question={quizQuestions[currentIndex]}
              onAnswerSubmit={handleAnswerSubmit}
              onNext={handleNext}
              isLast={currentIndex + 1 === quizQuestions.length}
              soundOn={soundOn}
              timedMode={timedMode}
              combo={combo}
            />
          </div>
        )}

        {/* RESULT SCREEN */}
        {screen === 'result' && (
          <div className="result-container">
            <div className="result-card no-print">
              <div className="result-trophy">
                <Trophy size={54} color="#D97706" />
              </div>
              <h1>Hoàn thành bài ôn tập!</h1>
              <p className="result-subtitle">{quizTitle}</p>

              <div className="result-stats">
                <div className="stat-box">
                  <span className="stat-num">
                    {correctCount}/{quizQuestions.length}
                  </span>
                  <span className="stat-label">Số câu đúng</span>
                </div>
                <div className="stat-box">
                  <span className="stat-num">{accuracyPct}%</span>
                  <span className="stat-label">Độ chính xác</span>
                </div>
                <div className="stat-box">
                  <span className="stat-num">
                    <Flame size={22} color="#EA580C" style={{ verticalAlign: 'middle' }} />{' '}
                    {bestCombo}
                  </span>
                  <span className="stat-label">Combo cao nhất</span>
                </div>
              </div>

              <div className="result-mascot-msg">
                <img src="/images/mascot.jpg" alt="Cú Bi Bi" />
                <p>
                  {correctCount === quizQuestions.length
                    ? 'Xuất sắc quá bé ơi! Bé đã trả lời đúng 100% các câu hỏi luôn! 🎉'
                    : accuracyPct >= 70
                    ? 'Bé làm rất tốt! Hãy xem lại vài câu chưa đúng bên dưới để đạt 100% nhé! 🌟'
                    : 'Cố lên bé nhé! Mỗi lần đọc giải thích là bé lại nhớ thêm thật nhiều kiến thức mới! 💪'}
                </p>
              </div>

              <div className="result-actions">
                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => startQuiz(quizQuestions, quizTitle)}
                >
                  <RotateCcw size={18} /> Làm lại bộ câu hỏi này
                </button>
                <button type="button" className="secondary-btn" onClick={goHome}>
                  <Award size={18} /> Chọn chủ đề khác
                </button>
              </div>
            </div>

            {/* CERTIFICATE (Print-friendly when accuracy >= 70%) */}
            {accuracyPct >= 70 && (
              <div className="certificate-wrap">
                <div className="certificate-controls no-print">
                  <input
                    type="text"
                    className="cert-name-input"
                    placeholder="Nhập tên của bé để in Giấy Khen..."
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                  />
                  <button
                    type="button"
                    className="primary-btn"
                    onClick={() => window.print()}
                  >
                    <Printer size={18} /> In Giấy Khen
                  </button>
                </div>

                <div className="certificate-card">
                  <div className="cert-border">
                    <div className="cert-header-icon">🏆</div>
                    <div className="cert-heading">GIẤY KHEN</div>
                    <div className="cert-sub">CHỨNG NHẬN HOÀN THÀNH ÔN TẬP IC3 LỚP 3</div>
                    <div className="cert-name-display">
                      {studentName.trim() || 'BÉ NGOAN HỌC GIỎI'}
                    </div>
                    <p className="cert-body">
                      Đã xuất sắc hoàn thành bài ôn tập <b>{quizTitle}</b> với kết quả{' '}
                      <b>
                        {correctCount}/{quizQuestions.length} câu đúng ({accuracyPct}%)
                      </b>
                      .
                    </p>
                    <div className="cert-footer">
                      <div className="cert-seal">
                        <img src="/images/mascot.jpg" alt="Cú Bi Bi" />
                        <span>Cú Bi Bi chứng nhận ⭐</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Review list */}
            <div className="review-list no-print">
              <h3>Chi tiết các câu vừa làm</h3>
              {quizQuestions.map((q, idx) => {
                const res = results.find((r) => r.id === q.id);
                const ok = res?.correct;
                return (
                  <div key={q.id} className={`review-item ${ok ? 'ok' : 'bad'}`}>
                    <div className="review-item-head">
                      {ok ? (
                        <CheckCircle2 size={20} color="#059669" />
                      ) : (
                        <XCircle size={20} color="#DC2626" />
                      )}
                      <span>
                        <b>Câu {idx + 1}</b> (Phần {q.part} - Chủ đề {String(q.topicNum).padStart(2, '0')} •{' '}
                        {QUESTION_PAGES[q.id]}): {q.question}
                      </span>
                    </div>
                    <p className="review-exp">{q.explanation}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
