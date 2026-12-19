import { Link } from "react-router-dom";

const blue = "var(--color-brand)";
const pale = "var(--color-on-dark-soft)";
const navy = "var(--color-sky-night)";

function Windows({ x, y, count, gap = 23 }) {
  return Array.from({ length: count }, (_, i) => (
    <g key={i} transform={`translate(${x + gap * i} ${y})`}>
      <path fill={navy} d="M0 0h14v22H0z" />
      <path stroke="white" strokeWidth="1.5" d="M7 0v22M0 8h14" />
      <path d="M-2 23h18" />
    </g>
  ));
}

export function Canal() {
  return <>
    {[22, 126].map(x => <g key={x} transform={`translate(${x} 0)`}>
      <path fill={pale} d="M0 158V64h10V54h10V44h10V34h14v10h10v10h10v10h10v94Z" />
      <Windows x={7} y={73} count={3} />
      <Windows x={7} y={105} count={3} />
      <path fill={blue} d="M27 158v-21h20v21M33 52h8v9h-8z" />
    </g>)}
    <path d="M68 158V52Q93 51 94 27L97 18H123L126 27Q127 51 152 52V158Z" />
    <path fill={blue} d="M64 52h92v7H64zM94 18q16-21 32 0zM99 158v-30a11 11 0 0 1 22 0v30" />
    <circle cx="110" cy="36" r="7" fill={navy} />
    {[68,100].map(y => <Windows key={y} x={77} y={y} count={3} gap={26} />)}
    <path d="M98 100h24v24H98z" stroke="none"/>
    <path d="M90 158v-6h40v6" />
  </>;
}

function Salon() {
  return <>
    <path fill={pale} d="M36 158V37h141v121z" />
    <path fill={blue} d="M30 30h153v9H30zM30 74h153v10H30z" />
    <Windows x={45} y={45} count={5} gap={27} />
    <path d="M46 158V93h34v65M89 93h78v55H89z" />
    <path fill={navy} d="M52 99h22v36H52zM97 142v-22a12 12 0 0 1 24 0v22M135 142v-22a12 12 0 0 1 24 0v22" />
    {[109,147].map(x => <g key={x} transform={`translate(${x} 0)`}>
      <path d="M0 93v9m-6 39H6M0 141v-7" />
      <rect x="-10" y="122" width="20" height="13" rx="4" fill={blue}/>
      <circle cy="102" r="4"/>
    </g>)}
    <path d="M177 83h21v12M177 135h21" />
    <rect x="190" y="93" width="16" height="44" rx="8"/>
    <path stroke={blue} strokeWidth="5" d="M193 109l10-9m-10 21 10-9m-10 21 10-9"/>
    <path d="M189 94h18m-18 42h18"/>
  </>;
}

function Bistro() {
  return <>
    <path fill={pale} d="M34 158V56h152v102Z"/>
    <path d="M29 50h162v8H29zM48 150v-33a16 16 0 0 1 32 0v33M94 158v-41a16 16 0 0 1 32 0v41M140 150v-33a16 16 0 0 1 32 0v33"/>
    <path fill={navy} d="M100 158v-41a10 10 0 0 1 20 0v41"/>
    <path fill="none" d="M95 41c10-9-9-10 1-19m14 19c12-12-10-15 2-28m13 28c10-9-9-10 1-19"/>
    {Array.from({ length: 10 }, (_, i) => (
      <path key={i} fill={i%2 ? "white" : blue}
        d={`M${35+i*15} 65h15L${38+i*18} 85v3a9 9 0 0 1-18 0v-3Z`} />
    ))}
    {[56,164].map(x => <g key={x} transform={`translate(${x} 0)`}>
      <path fill="none" d="M-32 125l4 33m-2-17h15l3 17m44-33-4 33m2-17H15l-3 17M0 132v26m-8 0H8"/>
      <path fill={blue} d="M-19 127h38v6h-38zM-4 127v-8l2-3v-6h4v6l2 3v8z"/>
    </g>)}
  </>;
}

function Painter() {
  return <>
    <path d="M40 158V75L110 22l70 53v83Z"/>
    <path fill={blue} stroke="none" d="M41 157V75l69-52 69 52v19h-21v-8h-24v13h-22v-6H90v10H41Z"/>
    <path fill={navy} d="M143 43V22h16v33L190 78l-6 7-74-55-74 55-6-7 80-62Z"/>
    <circle cx="110" cy="60" r="11"/>
    <path d="M100 60h20m-10-10v20M91 158v-48h35v48" />
    <Windows x={57} y={113} count={1}/>
    <Windows x={144} y={113} count={1}/>
    <g transform="translate(78 75) skewX(-23)">
      <path d="M0 0v83M20 0v83" strokeWidth="4"/>
      {[9,22,35,48,61,74].map(y => <path key={y} d={`M0 ${y}h20`}/>)}
    </g>
    <path fill="none" d="M171 86h18v11l-15 7v34"/>
    <rect x="144" y="80" width="38" height="12" rx="4" fill={pale}/>
    <path fill={blue} d="M161 136h30l-3 22h-24Z"/>
  </>;
}

const scenes = { amsterdam: Canal, kapper: Salon, restaurant: Bistro, schilder: Painter };

export default function Street({ links }) {
  return (
    <ul className="ed-street">
      {links.map(({ href, label }) => {
        const Scene = scenes[href.split("-").pop()];
        return (
          <li key={href}>
            <Link to={href}>
              <svg viewBox="0 0 220 158" aria-hidden="true" fill="white" stroke={navy} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
                <Scene />
              </svg>
              <span>{label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
