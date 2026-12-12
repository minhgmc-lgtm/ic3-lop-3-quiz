import React from 'react';

export default function TipIllustration({ questionId, category }) {
  const renderArt = () => {
    // QR Code on milk box / store
    if (questionId === 'p1-01') {
      return (
        <g>
          {/* Milk carton */}
          <rect x="8" y="16" width="30" height="40" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <path d="M8 16 L23 6 L38 16 Z" fill="#93C5FD" stroke="#2563EB" strokeWidth="2" />
          <text x="23" y="30" textAnchor="middle" fontSize="7" fontWeight="900" fill="#1E40AF">SỮA</text>
          {/* QR code on milk box */}
          <rect x="14" y="34" width="18" height="18" rx="2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="16" y="36" width="5" height="5" fill="#0F172A" />
          <rect x="25" y="36" width="5" height="5" fill="#0F172A" />
          <rect x="16" y="45" width="5" height="5" fill="#0F172A" />
          <rect x="24" y="44" width="6" height="6" fill="#0F172A" />
          {/* Big zoom QR */}
          <rect x="44" y="12" width="22" height="22" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <rect x="47" y="15" width="6" height="6" fill="#0F172A" />
          <rect x="57" y="15" width="6" height="6" fill="#0F172A" />
          <rect x="47" y="25" width="6" height="6" fill="#0F172A" />
          <rect x="56" y="24" width="7" height="7" fill="#0F172A" />
        </g>
      );
    }

    // Ctrl + D Bookmark tip
    if (questionId === 'p1-09' || questionId === 'p2-13') {
      return (
        <g>
          <rect x="6" y="18" width="28" height="24" rx="5" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
          <text x="20" y="34" textAnchor="middle" fontSize="9" fontWeight="900" fill="#4338CA">Ctrl</text>
          <text x="38" y="34" textAnchor="middle" fontSize="11" fontWeight="900" fill="#4338CA">+</text>
          <rect x="43" y="18" width="22" height="24" rx="5" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="54" y="34" textAnchor="middle" fontSize="10" fontWeight="900" fill="#92400E">D</text>
          <text x="36" y="56" textAnchor="middle" fontSize="14">⭐</text>
        </g>
      );
    }

    // Shift + Enter or Alt + F4 or Keyboard keys
    if (questionId === 'p1-13' || questionId === 'p1-27' || questionId === 'p2-17') {
      const label1 = questionId === 'p1-13' ? 'Shift' : questionId === 'p1-27' ? 'Alt' : 'Enter';
      const label2 = questionId === 'p1-13' ? '↵' : questionId === 'p1-27' ? 'F4' : 'Esc';
      return (
        <g>
          <rect x="6" y="18" width="30" height="24" rx="5" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2" />
          <text x="21" y="34" textAnchor="middle" fontSize="9" fontWeight="900" fill="#5B21B6">{label1}</text>
          <text x="39" y="34" textAnchor="middle" fontSize="10" fontWeight="900" fill="#5B21B6">+</text>
          <rect x="43" y="18" width="22" height="24" rx="5" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
          <text x="54" y="34" textAnchor="middle" fontSize="9" fontWeight="900" fill="#4C1D95">{label2}</text>
        </g>
      );
    }

    // Input vs Output / Peripherals
    if (questionId === 'p1-02' || questionId === 'p2-02') {
      return (
        <g>
          <rect x="10" y="14" width="24" height="32" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <line x1="22" y1="14" x2="22" y2="26" stroke="#0284C7" strokeWidth="2" />
          <path d="M40 20 L40 44 L52 38 L52 26 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <path d="M56 26 Q62 32 56 38" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    }

    // Ergonomics / Laptop sleeve / Safe charging
    if (questionId === 'p1-23' || questionId === 'p1-24' || questionId === 'p1-28' || questionId === 'p2-04') {
      return (
        <g>
          <rect x="12" y="16" width="48" height="34" rx="8" fill="#D1FAE5" stroke="#059669" strokeWidth="2.5" />
          <text x="36" y="39" textAnchor="middle" fontSize="20">
            {questionId === 'p1-24' ? '🪑' : questionId === 'p1-28' || questionId === 'p2-04' ? '🔋' : '💼'}
          </text>
        </g>
      );
    }

    // Passwords / Privacy / Safety
    if (questionId === 'p1-22' || questionId === 'p1-26' || questionId === 'p2-08' || category === 'safety') {
      return (
        <g>
          <path d="M36 8 L58 16 L58 34 Q58 50 36 58 Q14 50 14 34 L14 16 Z" fill="#D1FAE5" stroke="#059669" strokeWidth="2.5" />
          <text x="36" y="40" textAnchor="middle" fontSize="20">
            {questionId === 'p1-22' ? '🔐' : questionId === 'p1-21' ? '⏰' : '🛡️'}
          </text>
        </g>
      );
    }

    // Internet / Wi-Fi / Search
    if (category === 'internet') {
      return (
        <g>
          <circle cx="36" cy="32" r="22" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <text x="36" y="39" textAnchor="middle" fontSize="22">
            {questionId === 'p1-03' || questionId === 'p2-05' ? '📶' : '🔍'}
          </text>
        </g>
      );
    }

    // Communication
    if (category === 'communication') {
      return (
        <g>
          <rect x="12" y="14" width="48" height="36" rx="10" fill="#FCE7F3" stroke="#DB2777" strokeWidth="2.5" />
          <text x="36" y="39" textAnchor="middle" fontSize="22">
            {questionId === 'p1-15' ? '📹' : questionId === 'p1-18' ? '📊' : '✉️'}
          </text>
        </g>
      );
    }

    // Office / Documents / Default
    return (
      <g>
        <rect x="14" y="10" width="44" height="44" rx="10" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.5" />
        <text x="36" y="39" textAnchor="middle" fontSize="22">📝</text>
      </g>
    );
  };

  return (
    <div className="tip-illustration" aria-hidden="true">
      <svg viewBox="0 0 72 64" width="64" height="56">
        {renderArt()}
      </svg>
    </div>
  );
}
