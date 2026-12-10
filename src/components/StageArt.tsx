const belt = (
  <>
    <rect x="20" y="228" width="360" height="22" rx="4" fill="#0b120f" stroke="#40916C" strokeOpacity=".5" />
    <path d="M30 239h340" stroke="#fff" strokeOpacity=".25" strokeDasharray="3 14" className="anim" />
  </>
)
const bottle = (x: number, y = 168, s = 1) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="7" y="0" width="10" height="7" rx="2" fill="#4CC9F0" />
    <path d="M9 7h6v10c0 5 8 7 8 18v26a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4V35c0-11 8-13 8-18z" fill="#bfeaf7" fillOpacity=".85" stroke="#4CC9F0" />
    <rect x="1" y="38" width="22" height="16" fill="#2D6A4F" />
  </g>
)

const arts = [
  // Capture
  <g key="0">
    {belt}
    <rect x="150" y="26" width="100" height="44" rx="8" fill="#1B4332" stroke="#4CC9F0" />
    <circle cx="200" cy="48" r="13" fill="#101A17" stroke="#4CC9F0" strokeWidth="2" />
    <circle cx="200" cy="48" r="5" fill="#4CC9F0" />
    <path d="M200 70 130 228h140z" fill="#4CC9F0" fillOpacity=".14" />
    <path d="M200 70v-30" stroke="#40916C" strokeWidth="6" />
    {bottle(188, 166, 1)}
    <text x="30" y="280" fill="#A9BDB2" fontSize="12" fontFamily="JetBrains Mono, monospace">CAPTURE · IMAGE DU FLUX</text>
  </g>,
  // Analyse
  <g key="1">
    {belt}
    {bottle(188, 166, 1)}
    <rect x="164" y="156" width="72" height="82" fill="none" stroke="#F9C74F" strokeWidth="2" strokeDasharray="6 4" />
    <rect x="164" y="132" width="116" height="22" fill="#F9C74F" />
    <text x="172" y="148" fill="#101A17" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace">classe : plastique</text>
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        {[0, 1, 2].map((j) => (
          <circle key={j} cx={60 + i * 36} cy={40 + j * 26 + (i % 2) * 10} r="7" fill={(i + j) % 2 ? '#40916C' : '#4CC9F0'} fillOpacity=".85" />
        ))}
      </g>
    ))}
    <path d="M92 60h60M92 86h60" stroke="#4CC9F0" strokeOpacity=".4" />
    <text x="30" y="280" fill="#A9BDB2" fontSize="12" fontFamily="JetBrains Mono, monospace">ANALYSE IA · PRÉDICTION (EXEMPLE)</text>
  </g>,
  // Tri
  <g key="2">
    <path d="M20 150h200l90 -50" stroke="#0b120f" strokeWidth="26" fill="none" strokeLinecap="round" />
    <path d="M20 150h200" stroke="#40916C" strokeOpacity=".5" strokeWidth="1" />
    <g className="anim" style={{ transformOrigin: '210px 150px' }}>
      <rect x="196" y="116" width="10" height="64" rx="3" fill="#F9C74F" transform="rotate(-24 201 148)" />
    </g>
    {bottle(120, 92, 1)}
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <path d={`M${232 + i * 40} 196h34v46h-34z`} fill="#1B4332" stroke={i === 0 ? '#F9C74F' : '#40916C'} strokeWidth={i === 0 ? 2 : 1} />
        <text x={236 + i * 40} y="262" fill="#A9BDB2" fontSize="9" fontFamily="JetBrains Mono, monospace">{['PLA', 'CAR', 'MÉT', 'VER'][i]}</text>
      </g>
    ))}
    <text x="30" y="290" fill="#A9BDB2" fontSize="12" fontFamily="JetBrains Mono, monospace">TRI MÉCANIQUE · SYSTÈME HYPOTHÉTIQUE</text>
  </g>,
  // Contrôle humain
  <g key="3">
    <rect x="70" y="40" width="190" height="124" rx="10" fill="#1B4332" stroke="#4CC9F0" />
    <rect x="86" y="58" width="70" height="48" rx="4" fill="#101A17" />
    {bottle(108, 62, 0.62)}
    <rect x="166" y="58" width="80" height="10" rx="3" fill="#2D6A4F" />
    <rect x="166" y="76" width="56" height="10" rx="3" fill="#2D6A4F" />
    <rect x="86" y="118" width="74" height="28" rx="14" fill="#F9C74F" />
    <text x="100" y="136" fill="#101A17" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">À vérifier</text>
    <path d="M178 132l9 9 18-20" stroke="#4CC9F0" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M165 164v22h-30" stroke="#40916C" strokeWidth="6" />
    <circle cx="320" cy="96" r="22" fill="#F1F7F3" />
    <path d="M280 200c0-34 18-52 40-52s40 18 40 52z" fill="#2D6A4F" />
    <path d="M260 110h36" stroke="#4CC9F0" strokeDasharray="4 4" />
    <text x="30" y="280" fill="#A9BDB2" fontSize="12" fontFamily="JetBrains Mono, monospace">CONTRÔLE HUMAIN · CAS AMBIGUS</text>
  </g>,
]

export default function StageArt({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      {arts[i]}
    </svg>
  )
}
