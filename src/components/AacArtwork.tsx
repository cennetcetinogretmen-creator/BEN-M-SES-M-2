interface AacArtworkProps {
  artworkId: string;
  className?: string;
}

export function AacArtwork({ artworkId, className = 'w-full h-full' }: AacArtworkProps) {
  switch (artworkId) {
    case 'hayir':
    case 'block':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#FFDAD6" />
          <circle cx="160" cy="120" r="72" fill="#FFFFFF" stroke="#BA1A1A" strokeWidth="10" />
          <path d="M126 86 L194 154 M194 86 L126 154" stroke="#BA1A1A" strokeWidth="16" strokeLinecap="round" />
        </svg>
      );

    case 'istemiyorum':
    case 'do_not_disturb_on':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#FFE8E4" />
          <circle cx="160" cy="120" r="72" fill="#BA1A1A" />
          <rect x="110" y="108" width="100" height="24" rx="12" fill="#FFFFFF" />
        </svg>
      );

    case 'dur':
    case 'pan_tool':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#FFDBCD" />
          <polygon
            points="126,38 194,38 242,86 242,154 194,202 126,202 78,154 78,86"
            fill="#5E2E18"
          />
          {/* Open Palm Hand */}
          <path
            d="M128 164 V104 C128 98 138 98 138 104 V128 V86 C138 80 149 80 149 86 V124 V78 C149 72 160 72 160 78 V124 V84 C160 78 171 78 171 84 V130 L185 114 C190 109 198 115 194 122 L175 158 C170 168 161 174 150 174 H140 C132 174 128 170 128 164 Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'yardim':
    case 'support_agent':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#DAE5E3" />
          <circle cx="160" cy="120" r="74" fill="#FFFFFF" stroke="#004340" strokeWidth="6" />
          {/* Helping hands */}
          <path
            d="M84 134 L122 114 C130 110 138 114 146 122 L160 136 L142 152 L114 146 L84 158 Z"
            fill="#004340"
          />
          <path
            d="M236 106 L198 126 C190 130 182 126 174 118 L160 104 L178 88 L206 94 L236 82 Z"
            fill="#0F5C58"
          />
          <circle cx="160" cy="70" r="14" fill="#A23E18" />
          <path d="M160 61 V79 M151 70 H169" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'mola':
    case 'free_breakfast':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#FFDBCF" />
          <rect x="64" y="168" width="192" height="14" rx="7" fill="#A23E18" opacity="0.25" />
          {/* Warm cup */}
          <path d="M104 98 H196 V142 C196 164 178 176 150 176 C122 176 104 164 104 142 Z" fill="#A23E18" />
          <path d="M196 110 H214 C224 110 230 118 230 128 C230 138 224 146 214 146 H196" fill="none" stroke="#A23E18" strokeWidth="10" />
          <path d="M132 76 C126 66 138 58 132 48" fill="none" stroke="#5E2E18" strokeWidth="6" strokeLinecap="round" />
          <path d="M166 76 C160 66 172 58 166 48" fill="none" stroke="#5E2E18" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'merhaba':
    case 'waving_hand':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#E3F2F0" />
          <circle cx="160" cy="122" r="76" fill="#FFFFFF" />
          <path
            d="M126 168 L114 114 C112 106 122 103 125 111 L134 134 L128 84 C127 76 138 74 140 82 L147 124 L152 74 C153 66 164 67 164 75 L162 124 L174 84 C176 76 187 79 184 88 L173 134 L189 118 C195 112 204 120 198 128 L174 166 C168 175 158 180 146 180 C134 180 128 174 126 168 Z"
            fill="#E09F67"
            stroke="#5E2E18"
            strokeWidth="4"
          />
          <path d="M84 82 C74 96 74 114 82 128" fill="none" stroke="#004340" strokeWidth="6" strokeLinecap="round" />
          <path d="M234 78 C244 92 244 110 236 124" fill="none" stroke="#004340" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'iyiyim':
    case 'sentiment_satisfied':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#E8F5EC" />
          <circle cx="160" cy="120" r="72" fill="#F9C74F" stroke="#1B6B46" strokeWidth="6" />
          <circle cx="136" cy="106" r="8" fill="#1A1C1A" />
          <circle cx="184" cy="106" r="8" fill="#1A1C1A" />
          <circle cx="122" cy="124" r="10" fill="#F4A261" opacity="0.7" />
          <circle cx="198" cy="124" r="10" fill="#F4A261" opacity="0.7" />
          <path d="M130 134 C142 154 178 154 190 134" fill="none" stroke="#1A1C1A" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'anlamadim':
    case 'help':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#FFF3E0" />
          <circle cx="160" cy="120" r="70" fill="#FFFFFF" stroke="#8F5100" strokeWidth="6" />
          <path
            d="M138 96 C138 80 150 72 162 72 C176 72 186 82 186 94 C186 106 176 112 166 118 C161 121 160 126 160 134"
            fill="none"
            stroke="#8F5100"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <circle cx="160" cy="160" r="8" fill="#8F5100" />
        </svg>
      );

    case 'bed':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#E6EEEC" />
          <rect x="52" y="132" width="216" height="44" rx="8" fill="#004340" />
          <rect x="52" y="96" width="18" height="96" rx="6" fill="#0F5C58" />
          <rect x="250" y="114" width="18" height="78" rx="6" fill="#0F5C58" />
          <rect x="76" y="108" width="56" height="26" rx="10" fill="#FFFFFF" />
          <path d="M136 112 H246 V140 H136 Z" fill="#90D3CD" />
        </svg>
      );

    case 'ac_unit':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#E3F2FD" />
          <g stroke="#005A8D" strokeWidth="10" strokeLinecap="round">
            <line x1="160" y1="52" x2="160" y2="188" />
            <line x1="101" y1="86" x2="219" y2="154" />
            <line x1="219" y1="86" x2="101" y2="154" />
          </g>
          <circle cx="160" cy="120" r="16" fill="#FFFFFF" stroke="#005A8D" strokeWidth="6" />
        </svg>
      );

    case 'wb_sunny':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#FFF8E1" />
          <circle cx="160" cy="120" r="44" fill="#F59E0B" />
          <g stroke="#D97706" strokeWidth="10" strokeLinecap="round">
            <line x1="160" y1="42" x2="160" y2="62" />
            <line x1="160" y1="178" x2="160" y2="198" />
            <line x1="82" y1="120" x2="102" y2="120" />
            <line x1="218" y1="120" x2="238" y2="120" />
            <line x1="105" y1="65" x2="119" y2="79" />
            <line x1="201" y1="161" x2="215" y2="175" />
            <line x1="215" y1="65" x2="201" y2="79" />
            <line x1="119" y1="161" x2="105" y2="175" />
          </g>
        </svg>
      );

    case 'headphones':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#E8F0EE" />
          <path
            d="M92 134 V116 C92 78 122 48 160 48 C198 48 228 78 228 116 V134"
            fill="none"
            stroke="#004340"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <rect x="74" y="122" width="32" height="62" rx="14" fill="#0F5C58" />
          <rect x="214" y="122" width="32" height="62" rx="14" fill="#0F5C58" />
          <path d="M150 156 V112 L182 104 V146" fill="none" stroke="#A23E18" strokeWidth="6" strokeLinecap="round" />
          <circle cx="144" cy="158" r="9" fill="#A23E18" />
          <circle cx="176" cy="148" r="9" fill="#A23E18" />
        </svg>
      );

    case 'menu_book':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#F4F1EA" />
          <path d="M62 66 Q112 54 160 72 Q208 54 258 66 V176 Q208 164 160 182 Q112 164 62 176 Z" fill="#FFFFFF" stroke="#004340" strokeWidth="6" />
          <line x1="160" y1="72" x2="160" y2="182" stroke="#004340" strokeWidth="5" />
          <line x1="82" y1="98" x2="138" y2="98" stroke="#A23E18" strokeWidth="6" strokeLinecap="round" />
          <line x1="82" y1="120" x2="132" y2="120" stroke="#BEC9C7" strokeWidth="6" strokeLinecap="round" />
          <line x1="182" y1="98" x2="238" y2="98" stroke="#004340" strokeWidth="6" strokeLinecap="round" />
          <line x1="182" y1="120" x2="228" y2="120" stroke="#BEC9C7" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'palette':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#FFF3ED" />
          <path
            d="M160 52 C104 52 68 92 68 130 C68 166 102 188 136 188 C154 188 160 174 156 162 C153 152 160 144 172 144 H196 C228 144 252 126 252 98 C252 70 212 52 160 52 Z"
            fill="#F4D3B2"
            stroke="#5E2E18"
            strokeWidth="5"
          />
          <circle cx="116" cy="102" r="12" fill="#BA1A1A" />
          <circle cx="154" cy="84" r="12" fill="#004340" />
          <circle cx="196" cy="94" r="12" fill="#D97706" />
          <circle cx="104" cy="142" r="12" fill="#1B6B46" />
          <circle cx="204" cy="122" r="10" fill="#FFF3ED" stroke="#5E2E18" strokeWidth="3" />
        </svg>
      );

    case 'sports_esports':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#E8EEF2" />
          <rect x="64" y="130" width="58" height="58" rx="10" fill="#A23E18" />
          <rect x="132" y="130" width="58" height="58" rx="10" fill="#004340" />
          <rect x="200" y="130" width="58" height="58" rx="10" fill="#D97706" />
          <rect x="98" y="68" width="58" height="58" rx="10" fill="#1B6B46" />
          <polygon points="196,64 232,124 160,124" fill="#5E2E18" />
        </svg>
      );

    case 'park':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#E6F4EA" />
          <rect x="0" y="172" width="320" height="68" fill="#A5D6A7" />
          <circle cx="244" cy="58" r="24" fill="#F59E0B" />
          <rect x="148" y="118" width="24" height="64" rx="4" fill="#5E2E18" />
          <circle cx="160" cy="96" r="46" fill="#1B6B46" />
          <circle cx="128" cy="112" r="30" fill="#2E7D32" />
          <circle cx="192" cy="112" r="30" fill="#2E7D32" />
        </svg>
      );

    case 'favorite':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#FFEBEE" />
          <path
            d="M160 184 C160 184 82 136 82 88 C82 64 102 48 124 48 C142 48 154 58 160 70 C166 58 178 48 196 48 C218 48 238 64 238 88 C238 136 160 184 160 184 Z"
            fill="#BA1A1A"
          />
        </svg>
      );

    case 'avatar-ahmet':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
          <rect width="160" height="160" fill="#DAE5E3" />
          <path d="M24 160 C24 122 50 108 80 108 C110 108 136 122 136 160 Z" fill="#004340" />
          <circle cx="80" cy="68" r="34" fill="#F1C29B" />
          <path d="M46 66 C46 38 64 28 82 28 C102 28 114 40 114 64 C104 50 90 48 76 50 C62 52 54 58 46 66 Z" fill="#2F2622" />
          <circle cx="68" cy="70" r="3.5" fill="#1A1C1A" />
          <circle cx="92" cy="70" r="3.5" fill="#1A1C1A" />
          <path d="M68 84 C74 91 86 91 92 84" fill="none" stroke="#1A1C1A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'avatar-zeynep':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
          <rect width="160" height="160" fill="#FFDBCF" />
          <path d="M24 160 C24 122 50 108 80 108 C110 108 136 122 136 160 Z" fill="#A23E18" />
          <path d="M42 74 C42 36 60 24 80 24 C100 24 118 36 118 74 L122 110 H38 Z" fill="#3E2723" />
          <circle cx="80" cy="68" r="32" fill="#F5CBA7" />
          <path d="M48 64 C52 44 68 38 82 38 C98 38 108 46 112 64 C100 52 84 48 68 54 Z" fill="#3E2723" />
          <circle cx="68" cy="70" r="3.5" fill="#1A1C1A" />
          <circle cx="92" cy="70" r="3.5" fill="#1A1C1A" />
          <path d="M69 83 C75 90 85 90 91 83" fill="none" stroke="#1A1C1A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'avatar-mehmet':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
          <rect width="160" height="160" fill="#E9E8E5" />
          <path d="M24 160 C24 122 50 108 80 108 C110 108 136 122 136 160 Z" fill="#5E2E18" />
          <circle cx="80" cy="68" r="34" fill="#E8B48A" />
          <path d="M46 60 C48 34 64 28 80 28 C96 28 112 34 114 60 C102 48 60 48 46 60 Z" fill="#1E1A18" />
          <circle cx="68" cy="70" r="3.5" fill="#1A1C1A" />
          <circle cx="92" cy="70" r="3.5" fill="#1A1C1A" />
          <path d="M70 84 C76 89 84 89 90 84" fill="none" stroke="#1A1C1A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <div className="w-full h-full flex items-center justify-center bg-light-surface-variant/40 text-light-primary p-3">
          <span className="material-symbols-outlined text-[60px] select-none" aria-hidden="true">
            {artworkId}
          </span>
        </div>
      );
  }
}
