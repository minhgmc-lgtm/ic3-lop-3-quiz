import React from 'react';

const CuteFace = ({ x, y, happy = true }) => (
  <g transform={`translate(${x}, ${y})`}>
    <circle cx="-7" cy="0" r="2.2" fill="#1E293B" />
    <circle cx="7" cy="0" r="2.2" fill="#1E293B" />
    <circle cx="-11" cy="3.5" r="2.5" fill="#FDA4AF" opacity="0.7" />
    <circle cx="11" cy="3.5" r="2.5" fill="#FDA4AF" opacity="0.7" />
    {happy ? (
      <path d="M-4 4 Q0 8 4 4" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    ) : (
      <path d="M-4 6 Q0 3 4 6" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    )}
  </g>
);

export default function QuestionIllustration({ illustrationId, category }) {
  const bgMap = {
    devices: { from: '#FEF3C7', to: '#FDE68A', accent: '#F59E0B' },
    internet: { from: '#E0F2FE', to: '#BAE6FD', accent: '#0EA5E9' },
    safety: { from: '#D1FAE5', to: '#A7F3D0', accent: '#10B981' },
    communication: { from: '#FCE7F3', to: '#FBCFE8', accent: '#EC4899' },
    office: { from: '#EDE9FE', to: '#DDD6FE', accent: '#8B5CF6' }
  };
  const theme = bgMap[category] || bgMap.internet;

  const renderScene = () => {
    switch (illustrationId) {
      case 'files-qr-folder':
        return (
          <g>
            {/* Folder */}
            <g transform="translate(36, 48)">
              <path d="M0 12 Q0 4 8 4 L26 4 L32 12 L68 12 Q74 12 74 18 L74 56 Q74 62 68 62 L8 62 Q0 62 0 54 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
              <CuteFace x={37} y={36} />
              <text x="37" y="76" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400E">Thư mục</text>
            </g>
            {/* File */}
            <g transform="translate(132, 42)">
              <path d="M0 6 Q0 0 6 0 L38 0 L52 14 L52 62 Q52 68 46 68 L6 68 Q0 68 0 62 Z" fill="#FFFFFF" stroke="#6366F1" strokeWidth="2.5" />
              <path d="M38 0 L38 14 L52 14" fill="#C7D2FE" stroke="#6366F1" strokeWidth="2" />
              <line x1="10" y1="24" x2="40" y2="24" stroke="#A5B4FC" strokeWidth="3" strokeLinecap="round" />
              <line x1="10" y1="34" x2="36" y2="34" stroke="#A5B4FC" strokeWidth="3" strokeLinecap="round" />
              <CuteFace x={26} y={50} />
              <text x="26" y="82" textAnchor="middle" fontSize="10" fontWeight="800" fill="#4338CA">Tập tin</text>
            </g>
            {/* QR Code */}
            <g transform="translate(210, 48)">
              <rect x="0" y="0" width="58" height="58" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
              <rect x="8" y="8" width="16" height="16" rx="2" fill="#0F172A" />
              <rect x="12" y="12" width="8" height="8" fill="#FFFFFF" />
              <rect x="34" y="8" width="16" height="16" rx="2" fill="#0F172A" />
              <rect x="38" y="12" width="8" height="8" fill="#FFFFFF" />
              <rect x="8" y="34" width="16" height="16" rx="2" fill="#0F172A" />
              <rect x="12" y="38" width="8" height="8" fill="#FFFFFF" />
              <rect x="32" y="32" width="7" height="7" fill="#0F172A" />
              <rect x="43" y="32" width="7" height="7" fill="#0F172A" />
              <rect x="32" y="43" width="18" height="7" fill="#0F172A" />
              <text x="29" y="76" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0F172A">Mã QR</text>
            </g>
          </g>
        );

      case 'desktop-vs-mobile':
        return (
          <g>
            {/* Desktop fixed */}
            <g transform="translate(32, 34)">
              <rect x="0" y="0" width="88" height="60" rx="8" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
              <rect x="6" y="6" width="76" height="46" rx="4" fill="#E0F2FE" />
              <CuteFace x={44} y={28} />
              <rect x="36" y="60" width="16" height="14" fill="#64748B" />
              <rect x="22" y="74" width="44" height="6" rx="3" fill="#475569" />
              <text x="44" y="96" textAnchor="middle" fontSize="10" fontWeight="800" fill="#334155">Máy để bàn</text>
            </g>
            {/* Laptop & Phone & Headphones */}
            <g transform="translate(150, 42)">
              <rect x="0" y="0" width="60" height="40" rx="6" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2.5" />
              <rect x="5" y="5" width="50" height="30" rx="3" fill="#EFF6FF" />
              <CuteFace x={30} y={20} />
              <path d="M-6 42 L66 42 L70 48 L-10 48 Z" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="2" />
              <text x="30" y="68" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1E40AF">Di động</text>
            </g>
            {/* Headphones */}
            <g transform="translate(232, 40)">
              <path d="M8 32 A18 18 0 0 1 44 32" fill="none" stroke="#EC4899" strokeWidth="5" strokeLinecap="round" />
              <rect x="2" y="28" width="10" height="18" rx="5" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
              <rect x="40" y="28" width="10" height="18" rx="5" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
              <text x="26" y="68" textAnchor="middle" fontSize="10" fontWeight="800" fill="#9D174D">Âm thanh</text>
            </g>
          </g>
        );

      case 'smartphone-internet':
      case 'tablet-internet':
        return (
          <g>
            <g transform="translate(115, 28)">
              <rect x="0" y="0" width="70" height="106" rx="14" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
              <rect x="6" y="10" width="58" height="82" rx="8" fill="#E0F2FE" />
              <CuteFace x={35} y={54} />
              <circle cx="35" cy="99" r="3" fill="#94A3B8" />
            </g>
            {/* Wi-Fi waves */}
            <g transform="translate(46, 46)">
              <path d="M8 24 A24 24 0 0 1 44 24" fill="none" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
              <path d="M15 32 A14 14 0 0 1 37 32" fill="none" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" />
              <circle cx="26" cy="40" r="4" fill="#0369A1" />
              <text x="26" y="60" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0369A1">Wi-Fi</text>
            </g>
            {/* 4G/5G signal bars */}
            <g transform="translate(212, 48)">
              <rect x="0" y="26" width="8" height="12" rx="2" fill="#10B981" />
              <rect x="12" y="18" width="8" height="20" rx="2" fill="#10B981" />
              <rect x="24" y="10" width="8" height="28" rx="2" fill="#10B981" />
              <rect x="36" y="2" width="8" height="36" rx="2" fill="#059669" />
              <text x="22" y="58" textAnchor="middle" fontSize="10" fontWeight="800" fill="#047857">4G / 5G</text>
            </g>
          </g>
        );

      case 'digital-footprint':
      case 'online-forever':
      case 'internet-truths':
        return (
          <g>
            {/* Cute footprints */}
            <g transform="translate(50, 38) rotate(-12)">
              <ellipse cx="22" cy="36" rx="14" ry="20" fill="#34D399" stroke="#047857" strokeWidth="2.5" />
              <circle cx="10" cy="10" r="5" fill="#34D399" stroke="#047857" strokeWidth="2" />
              <circle cx="22" cy="6" r="5.5" fill="#34D399" stroke="#047857" strokeWidth="2" />
              <circle cx="34" cy="11" r="4.5" fill="#34D399" stroke="#047857" strokeWidth="2" />
            </g>
            <g transform="translate(115, 58) rotate(10)">
              <ellipse cx="22" cy="36" rx="14" ry="20" fill="#6EE7B7" stroke="#047857" strokeWidth="2.5" />
              <circle cx="10" cy="10" r="5" fill="#6EE7B7" stroke="#047857" strokeWidth="2" />
              <circle cx="22" cy="6" r="5.5" fill="#6EE7B7" stroke="#047857" strokeWidth="2" />
              <circle cx="34" cy="11" r="4.5" fill="#6EE7B7" stroke="#047857" strokeWidth="2" />
            </g>
            {/* Cloud & camera */}
            <g transform="translate(185, 36)">
              <path d="M18 46 Q2 46 2 32 Q2 20 14 18 Q20 4 38 6 Q54 6 58 20 Q72 22 72 34 Q72 46 56 46 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
              <CuteFace x={37} y={28} />
              <text x="37" y="66" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0369A1">Lưu mãi mãi</text>
            </g>
          </g>
        );

      case 'positive-citizen':
      case 'negative-citizen':
      case 'cyberbullying-stop':
      case 'community-privacy-troll':
        return (
          <g>
            {/* Shield */}
            <g transform="translate(112, 24)">
              <path d="M38 4 L72 16 L72 48 Q72 78 38 96 Q4 78 4 48 L4 16 Z" fill="#34D399" stroke="#047857" strokeWidth="3" />
              <path d="M38 14 L62 23 L62 47 Q62 70 38 84 Q14 70 14 47 L14 23 Z" fill="#ECFDF5" />
              <CuteFace x={38} y={48} happy={illustrationId !== 'negative-citizen'} />
            </g>
            {/* Heart & Chat */}
            <g transform="translate(46, 52)">
              <circle cx="22" cy="22" r="20" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
              <text x="22" y="28" textAnchor="middle" fontSize="18">🤝</text>
            </g>
            <g transform="translate(212, 52)">
              <circle cx="22" cy="22" r="20" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
              <text x="22" y="28" textAnchor="middle" fontSize="18">🛡️</text>
            </g>
          </g>
        );

      case 'browser-website-search':
      case 'browser-ui':
      case 'url-signpost':
      case 'bookmark-star':
      case 'webpage-school':
      case 'research-search-page':
      case 'address-bar-copy':
      case 'website-credibility':
      case 'bookmarks-favorites':
      case 'web-application':
        return (
          <g>
            {/* Browser window */}
            <g transform="translate(38, 24)">
              <rect x="0" y="0" width="224" height="106" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
              <path d="M0 12 Q0 0 12 0 L212 0 Q224 0 224 12 L224 26 L0 26 Z" fill="#BAE6FD" />
              {/* Tab */}
              <path d="M16 26 L22 6 L84 6 L90 26 Z" fill="#FFFFFF" />
              <circle cx="204" cy="13" r="4" fill="#EF4444" />
              <circle cx="190" cy="13" r="4" fill="#F59E0B" />
              {/* Address bar */}
              <rect x="14" y="34" width="196" height="22" rx="11" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
              <text x="26" y="49" fontSize="10" fontWeight="700" fill="#0369A1">https://truonghoc.edu.vn</text>
              {/* Bookmark star */}
              <text x="192" y="50" fontSize="13">⭐</text>
              {/* Content */}
              <CuteFace x={112} y={78} />
              {illustrationId === 'bookmark-star' && (
                <rect x="132" y="64" width="76" height="24" rx="6" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
              )}
              {illustrationId === 'bookmark-star' && (
                <text x="170" y="80" textAnchor="middle" fontSize="10" fontWeight="800" fill="#B45309">Ctrl + D</text>
              )}
            </g>
          </g>
        );

      case 'keyboard-enter':
      case 'keyboard-keys-5':
        return (
          <g>
            {/* Keyboard keys */}
            <g transform="translate(26, 28)">
              <rect x="0" y="0" width="54" height="38" rx="8" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.5" />
              <text x="27" y="23" textAnchor="middle" fontSize="11" fontWeight="800" fill="#5B21B6">Esc</text>

              <rect x="66" y="0" width="66" height="38" rx="8" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.5" />
              <text x="99" y="23" textAnchor="middle" fontSize="11" fontWeight="800" fill="#5B21B6">Tab ⇥</text>

              <rect x="144" y="0" width="102" height="38" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
              <text x="195" y="23" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400E">Backspace ⌫</text>

              <rect x="0" y="50" width="110" height="40" rx="8" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.5" />
              <text x="55" y="74" textAnchor="middle" fontSize="11" fontWeight="800" fill="#5B21B6">Caps Lock</text>

              <rect x="124" y="50" width="122" height="40" rx="8" fill="#DDD6FE" stroke="#6D28D9" strokeWidth="3" />
              <text x="185" y="74" textAnchor="middle" fontSize="12" fontWeight="800" fill="#4C1D95">Enter ↵</text>
            </g>
          </g>
        );

      case 'text-document-edit':
      case 'presentation-stage':
      case 'document-formatting':
      case 'doc-vs-slides':
        return (
          <g>
            {/* Document */}
            <g transform="translate(42, 26)">
              <rect x="0" y="0" width="84" height="98" rx="10" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.5" />
              <text x="14" y="26" fontSize="14" fontWeight="900" fill="#7C3AED">Aa</text>
              <rect x="40" y="16" width="32" height="8" rx="4" fill="#FDE047" />
              <line x1="14" y1="40" x2="70" y2="40" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
              <line x1="14" y1="52" x2="62" y2="52" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
              <CuteFace x={42} y={76} />
            </g>
            {/* Presentation Slide */}
            <g transform="translate(152, 30)">
              <rect x="0" y="0" width="110" height="74" rx="10" fill="#FFFFFF" stroke="#EC4899" strokeWidth="2.5" />
              <rect x="10" y="10" width="90" height="14" rx="4" fill="#FBCFE8" />
              <circle cx="34" cy="48" r="14" fill="#F472B6" />
              <path d="M34 48 L34 34 A14 14 0 0 1 48 48 Z" fill="#FBBF24" />
              <line x1="58" y1="40" x2="94" y2="40" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
              <line x1="58" y1="52" x2="86" y2="52" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
              <line x1="55" y1="74" x2="55" y2="90" stroke="#EC4899" strokeWidth="4" />
              <line x1="36" y1="90" x2="74" y2="90" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'email-greeting':
      case 'email-parts':
      case 'phishing-email':
        return (
          <g>
            <g transform="translate(68, 28)">
              <rect x="0" y="10" width="164" height="96" rx="12" fill="#FFFFFF" stroke={illustrationId === 'phishing-email' ? '#EF4444' : '#EC4899'} strokeWidth="3" />
              <path d="M0 22 L82 68 L164 22" fill="none" stroke={illustrationId === 'phishing-email' ? '#EF4444' : '#EC4899'} strokeWidth="3" />
              <CuteFace x={82} y={80} happy={illustrationId !== 'phishing-email'} />
              {illustrationId === 'phishing-email' && (
                <text x="142" y="22" fontSize="22">⚠️</text>
              )}
              {illustrationId === 'email-greeting' && (
                <text x="82" y="42" textAnchor="middle" fontSize="11" fontWeight="800" fill="#BE185D">Thưa cô giáo,</text>
              )}
            </g>
          </g>
        );

      case 'communication-modes':
      case 'communication-scenarios':
      case 'teamwork-puzzle':
      case 'collaboration-goals':
        return (
          <g>
            <g transform="translate(38, 32)">
              <circle cx="42" cy="40" r="32" fill="#FBCFE8" stroke="#DB2777" strokeWidth="2.5" />
              <CuteFace x={42} y={40} />
              <circle cx="182" cy="40" r="32" fill="#BFDBFE" stroke="#2563EB" strokeWidth="2.5" />
              <CuteFace x={182} y={40} />
              <path d="M84 36 Q112 16 140 36" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeDasharray="6 4" strokeLinecap="round" />
              <path d="M84 48 Q112 68 140 48" fill="none" stroke="#10B981" strokeWidth="3.5" strokeDasharray="6 4" strokeLinecap="round" />
              <text x="112" y="96" textAnchor="middle" fontSize="11" fontWeight="800" fill="#831843">Giao tiếp & Cộng tác</text>
            </g>
          </g>
        );

      case 'facts-vs-opinions':
        return (
          <g>
            <g transform="translate(34, 30)">
              <rect x="0" y="0" width="104" height="90" rx="14" fill="#FFFFFF" stroke="#10B981" strokeWidth="3" />
              <text x="52" y="34" textAnchor="middle" fontSize="22" fontWeight="900" fill="#059669">24 giờ</text>
              <text x="52" y="56" textAnchor="middle" fontSize="11" fontWeight="800" fill="#047857">= 1 ngày</text>
              <text x="52" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="#10B981">SỰ THẬT ✓</text>
            </g>
            <g transform="translate(162, 30)">
              <rect x="0" y="0" width="104" height="90" rx="14" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="3" />
              <text x="52" y="36" textAnchor="middle" fontSize="24">💭</text>
              <text x="52" y="58" textAnchor="middle" fontSize="11" fontWeight="800" fill="#B45309">"Tuyệt vời!"</text>
              <text x="52" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="#D97706">Ý KIẾN</text>
            </g>
          </g>
        );

      case 'media-balance':
        return (
          <g>
            {/* Balance scale */}
            <g transform="translate(50, 26)">
              <line x1="100" y1="22" x2="100" y2="96" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
              <rect x="70" y="94" width="60" height="10" rx="5" fill="#64748B" />
              <line x1="24" y1="36" x2="176" y2="36" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
              <circle cx="24" cy="56" r="22" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
              <text x="24" y="63" textAnchor="middle" fontSize="20">💻</text>
              <circle cx="176" cy="56" r="22" fill="#BBF7D0" stroke="#16A34A" strokeWidth="2.5" />
              <text x="176" y="63" textAnchor="middle" fontSize="20">⚽</text>
            </g>
          </g>
        );

      case 'strong-password':
      case 'private-info-lock':
      case 'safe-online-friend':
        return (
          <g>
            <g transform="translate(96, 22)">
              <path d="M32 36 L32 22 A22 22 0 0 1 76 22 L76 36" fill="none" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
              <rect x="16" y="36" width="76" height="62" rx="14" fill="#FBBF24" stroke="#B45309" strokeWidth="3" />
              <CuteFace x={54} y={64} />
              <rect x="28" y="80" width="52" height="12" rx="6" fill="#FFFFFF" />
              <text x="54" y="89" textAnchor="middle" fontSize="9" fontWeight="900" fill="#B45309">A9#k!2mZ</text>
            </g>
          </g>
        );

      case 'device-hazards':
        return (
          <g>
            <g transform="translate(32, 34)">
              <circle cx="34" cy="40" r="28" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
              <text x="34" y="48" textAnchor="middle" fontSize="24">🌧️</text>
              <circle cx="118" cy="40" r="28" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
              <text x="118" y="48" textAnchor="middle" fontSize="24">🍔</text>
              <circle cx="202" cy="40" r="28" fill="#FCE7F3" stroke="#DB2777" strokeWidth="2.5" />
              <text x="202" y="48" textAnchor="middle" fontSize="24">👆</text>
              <text x="118" y="88" textAnchor="middle" fontSize="11" fontWeight="800" fill="#B91C1C">Cẩn thận bảo vệ máy!</text>
            </g>
          </g>
        );

      case 'ergonomics-posture':
        return (
          <g>
            <g transform="translate(56, 22)">
              {/* Desk & Monitor */}
              <rect x="108" y="16" width="60" height="44" rx="6" fill="#334155" />
              <rect x="113" y="21" width="50" height="34" rx="3" fill="#BAE6FD" />
              <rect x="132" y="60" width="12" height="12" fill="#64748B" />
              <rect x="92" y="72" width="88" height="8" rx="4" fill="#92400E" />
              {/* Cute kid sitting straight */}
              <circle cx="48" cy="28" r="14" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
              <rect x="36" y="44" width="24" height="32" rx="8" fill="#3B82F6" />
              <path d="M48 76 L72 76 L72 102" fill="none" stroke="#1E3A8A" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              <text x="94" y="114" textAnchor="middle" fontSize="10" fontWeight="800" fill="#047857">Ngồi thẳng, chân chạm sàn ✓</text>
            </g>
          </g>
        );

      case 'safe-charging':
      case 'charging-spots':
        return (
          <g>
            <g transform="translate(88, 24)">
              <rect x="26" y="10" width="72" height="88" rx="12" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
              <rect x="32" y="18" width="60" height="68" rx="6" fill="#D1FAE5" />
              <text x="62" y="56" textAnchor="middle" fontSize="26">⚡</text>
              <rect x="0" y="98" width="124" height="10" rx="5" fill="#94A3B8" />
              <text x="62" y="122" textAnchor="middle" fontSize="10" fontWeight="800" fill="#047857">Sạc nơi khô ráo, thoáng mát</text>
            </g>
          </g>
        );

      default:
        return (
          <g>
            <g transform="translate(92, 26)">
              <rect x="0" y="0" width="116" height="84" rx="14" fill="#FFFFFF" stroke={theme.accent} strokeWidth="3" />
              <CuteFace x={58} y={38} />
              <rect x="20" y="58" width="76" height="12" rx="6" fill={theme.to} />
              <rect x="38" y="84" width="40" height="10" rx="4" fill={theme.accent} />
            </g>
          </g>
        );
    }
  };

  return (
    <div
      style={{
        background: `linear-gradient(135deg, ${theme.from} 0%, ${theme.to} 100%)`,
        borderRadius: '20px',
        border: `3px solid ${theme.accent}33`,
        padding: '8px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden'
      }}
    >
      <svg
        viewBox="0 0 300 150"
        style={{ width: '100%', maxWidth: '340px', height: 'auto', display: 'block' }}
        role="img"
        aria-label="Hình minh họa câu hỏi"
      >
        {/* Decorative sparkles */}
        <circle cx="20" cy="20" r="4" fill="#FFFFFF" opacity="0.8" />
        <circle cx="280" cy="26" r="5" fill="#FFFFFF" opacity="0.8" />
        <circle cx="268" cy="130" r="3.5" fill="#FFFFFF" opacity="0.8" />
        <circle cx="26" cy="126" r="3" fill="#FFFFFF" opacity="0.8" />
        {renderScene()}
      </svg>
    </div>
  );
}
