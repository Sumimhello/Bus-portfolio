interface LoBotVisualProps {
  compact?: boolean;
}

export function LoBotVisual({ compact = false }: LoBotVisualProps) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#EFF4FB] ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <svg
        viewBox="0 0 640 360"
        role="img"
        aria-label="LoBot 1 to 10 year Brent crude oil and electricity scenario forecast chart with fuel levy trigger"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="lobot-band-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="lobot-line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>

        {/* Subtle Cartesian grid lines */}
        <g stroke="rgba(15,23,42,0.08)" strokeWidth="1">
          <line x1="48" y1="68" x2="604" y2="68" />
          <line x1="48" y1="126" x2="604" y2="126" />
          <line x1="48" y1="184" x2="604" y2="184" />
          <line x1="48" y1="242" x2="604" y2="242" />
          <line x1="48" y1="294" x2="604" y2="294" />
          <line x1="168" y1="56" x2="168" y2="294" />
          <line x1="308" y1="56" x2="308" y2="294" />
          <line x1="456" y1="56" x2="456" y2="294" />
          <line x1="604" y1="56" x2="604" y2="294" />
        </g>

        {/* Top Header */}
        <text
          x="48"
          y="30"
          fill="#1D4ED8"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="11"
          fontWeight="600"
          letterSpacing="1.2"
        >
          LOBOT EAAS · BRENT CRUDE &amp; ELECTRICITY SCENARIOS
        </text>
        <text
          x="604"
          y="30"
          textAnchor="end"
          fill="#475569"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="11"
        >
          1–10 YEAR HORIZON
        </text>

        {/* Historical vertical boundary */}
        <line
          x1="168"
          y1="56"
          x2="168"
          y2="294"
          stroke="rgba(37,99,235,0.4)"
          strokeDasharray="4 4"
          strokeWidth="1"
        />
        <text
          x="108"
          y="78"
          textAnchor="middle"
          fill="#64748B"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
        >
          HISTORICAL BASELINE
        </text>
        <text
          x="386"
          y="78"
          textAnchor="middle"
          fill="#1D4ED8"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
          fontWeight="600"
        >
          BAYESIAN NN SCENARIO ENVELOPE
        </text>

        {/* Optimistic-to-Pessimistic Forecast Envelope */}
        <polygon
          points="168,214 252,188 344,148 456,112 604,84 604,244 456,246 344,238 252,226 168,214"
          fill="url(#lobot-band-grad)"
        />

        {/* Historical series */}
        <polyline
          points="48,246 84,238 122,222 168,214"
          fill="none"
          stroke="#64748B"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Pessimistic / Maximum curve */}
        <polyline
          points="168,214 252,188 344,148 456,112 604,84"
          fill="none"
          stroke="#1E40AF"
          strokeWidth="1.75"
          strokeDasharray="5 4"
        />

        {/* Optimistic / Minimum curve */}
        <polyline
          points="168,214 252,226 344,238 456,246 604,244"
          fill="none"
          stroke="#0284C7"
          strokeOpacity="0.8"
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />

        {/* Average Trajectory */}
        <polyline
          points="168,214 252,204 344,186 456,166 604,146"
          fill="none"
          stroke="url(#lobot-line-grad)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Forecast Surge Inflection Marker */}
        <circle cx="344" cy="148" r="5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
        <rect
          x="232"
          y="98"
          width="284"
          height="30"
          rx="6"
          fill="#FFFFFF"
          stroke="rgba(37,99,235,0.4)"
          strokeWidth="1"
        />
        <text
          x="374"
          y="117"
          textAnchor="middle"
          fill="#0B1228"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10.5"
          fontWeight="600"
        >
          SURGE ALERT (+10–15%): HEDGE / RAIL SHIFT
        </text>

        {/* Curve Labels */}
        <text x="536" y="76" fill="#1E40AF" fontFamily="IBM Plex Mono, monospace" fontSize="10">
          Pessimistic (Max)
        </text>
        <text x="546" y="166" fill="#0B1228" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600">
          Average
        </text>
        <text x="536" y="262" fill="#0284C7" fontFamily="IBM Plex Mono, monospace" fontSize="10">
          Optimistic (Min)
        </text>

        {/* Bottom Horizon Labels */}
        <g fill="#64748B" fontFamily="IBM Plex Mono, monospace" fontSize="10" textAnchor="middle">
          <text x="48" y="312">T-2Y</text>
          <text x="168" y="312" fill="#0B1228" fontWeight="600">NOW</text>
          <text x="308" y="312">Y3</text>
          <text x="456" y="312">Y6</text>
          <text x="604" y="312">Y10</text>
        </g>

        {/* Bottom Architecture Bar */}
        <line x1="48" y1="326" x2="604" y2="326" stroke="rgba(15,23,42,0.12)" strokeWidth="1" />
        <text
          x="48"
          y="346"
          fill="#1D4ED8"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10.5"
          fontWeight="600"
        >
          FUEL LEVY = ((CDP − BDP) / BDP) / FF
        </text>
        <text
          x="604"
          y="346"
          textAnchor="end"
          fill="#475569"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10.5"
        >
          LSTM · TFT · XGBOOST · 8 DRIVERS
        </text>
      </svg>
    </div>
  );
}
