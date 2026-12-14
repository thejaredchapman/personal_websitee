// Flat illustrations drawn in code, one place per tale. The weather follows the reader's choices.
const SKY = { dawn: ['#ffd6a5', '#ffadad'], bright: ['#7fd8ff', '#fff3b0'], cloudy: ['#a9bbd0', '#e3d9ec'], stormy: ['#4d5a80', '#8b7fa8'] }

const Person = ({ x, shirt, skin }) => (
  <g transform={`translate(${x} 112)`}>
    <path d="M-15 52 Q-15 20 0 20 Q15 20 15 52 Z" fill={shirt} />
    <circle cy="10" r="11" fill={skin} />
    <circle cx="-4" cy="9" r="1.6" fill="#222" /><circle cx="4" cy="9" r="1.6" fill="#222" />
    <path d="M-4 15 Q0 18 4 15" stroke="#222" strokeWidth="1.4" fill="none" />
  </g>
)

const PLACES = {
  brindlecask: (
    <>
      <rect x="28" y="68" width="112" height="86" fill="#2f6fbd" /><path d="M20 70 L84 34 L148 70 Z" fill="#ffb703" />
      <rect x="62" y="104" width="44" height="50" fill="#123a6b" />
      <g fill="#e76f51"><rect x="168" y="118" width="52" height="30" rx="3" /><rect x="222" y="128" width="24" height="20" rx="3" /></g>
      <g fill="#222"><circle cx="182" cy="150" r="7" /><circle cx="232" cy="150" r="7" /></g>
      <g fill="#c98b4b"><rect x="32" y="132" width="20" height="22" /><rect x="112" y="136" width="18" height="18" /></g>
    </>
  ),
  fernlight: (
    <>
      <rect x="36" y="58" width="120" height="96" rx="8" fill="#f8fff9" /><rect x="36" y="58" width="120" height="20" fill="#2a9d8f" />
      <path d="M90 86 h12 v12 h12 v12 h-12 v12 h-12 v-12 h-12 v-12 h12 Z" fill="#e63946" />
      <rect x="82" y="126" width="28" height="28" fill="#2a9d8f" />
      <g stroke="#2d8a4e" strokeWidth="4" fill="none" strokeLinecap="round"><path d="M188 154 Q180 108 208 92" /><path d="M188 154 Q214 116 236 122" /><path d="M188 154 Q166 122 158 130" /></g>
      <g fill="#52b788"><circle cx="208" cy="92" r="9" /><circle cx="236" cy="122" r="8" /><circle cx="196" cy="112" r="7" /></g>
    </>
  ),
  oakspur: (
    <>
      <rect x="30" y="64" width="104" height="90" fill="#8338ec" /><g fill="#ffdd57">{[0, 1, 2].map((r) => [0, 1, 2].map((col) => <rect key={`${r}-${col}`} x={42 + col * 30} y={76 + r * 24} width="18" height="14" />))}</g>
      <rect x="188" y="96" width="14" height="58" fill="#7f4f24" />
      <g fill="#f4762d"><circle cx="195" cy="80" r="30" /><circle cx="170" cy="96" r="20" /><circle cx="222" cy="96" r="21" /></g>
    </>
  ),
  marigold: (
    <>
      <rect x="30" y="96" width="180" height="58" fill="#fff1d0" />
      <g>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${30 + i * 30} 64 h30 v30 q-15 14 -30 0 Z`} fill={i % 2 ? '#ffffff' : '#e63946'} />)}</g>
      <g fill="#d62f6e">{[46, 74, 102].map((x) => <rect key={x} x={x} y="118" width="20" height="26" rx="4" />)}</g>
      <g fill="#ffb703">{[136, 158, 180, 147, 169].map((x, i) => <circle key={x} cx={x} cy={i < 3 ? 138 : 122} r="10" />)}</g>
    </>
  ),
  bramblegate: (
    <>
      <rect x="40" y="76" width="130" height="78" fill="#d1495b" /><path d="M40 76 l32 -24 v24 l33 -24 v24 l33 -24 v24 Z" fill="#a4303f" />
      <rect x="146" y="34" width="14" height="44" fill="#6b4a5e" />
      <g stroke="#2b2d42" strokeWidth="4">{[186, 200, 214, 228, 242].map((x) => <line key={x} x1={x} y1="104" x2={x} y2="154" />)}<line x1="182" y1="114" x2="246" y2="114" /></g>
      <g fill="#6a2c91">{[[52, 148], [62, 143], [160, 148], [250, 140], [182, 150]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" />)}</g>
    </>
  ),
}

export default function Scene({ id, sky, label }) {
  const [top, bottom] = SKY[sky]
  const gradient = `sky-${id}-${sky}`
  return (
    <svg className="book-art" viewBox="0 0 320 180" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bottom} /></linearGradient></defs>
      <rect width="320" height="180" fill={`url(#${gradient})`} />
      {(sky === 'bright' || sky === 'dawn') && <circle cx="272" cy={sky === 'bright' ? 34 : 78} r="22" fill="#ffd60a" />}
      {(sky === 'cloudy' || sky === 'stormy') && (
        <g fill={sky === 'stormy' ? '#2f3655' : '#ffffff'}><ellipse cx="66" cy="28" rx="34" ry="13" /><ellipse cx="90" cy="20" rx="24" ry="14" /><ellipse cx="252" cy="36" rx="38" ry="14" /></g>
      )}
      {sky === 'stormy' && <g stroke="#bfe3ff" strokeWidth="2">{Array.from({ length: 18 }, (_, i) => <line key={i} x1={14 + i * 18} y1={48 + (i % 3) * 14} x2={9 + i * 18} y2={62 + (i % 3) * 14} />)}</g>}
      <path d="M0 150 Q80 128 170 148 T320 142 V180 H0 Z" fill="#70c46b" />
      {PLACES[id]}
      <Person x={268} shirt="#ff6b6b" skin="#c68863" />
      <Person x={300} shirt="#3a86ff" skin="#8d5a3b" />
    </svg>
  )
}
