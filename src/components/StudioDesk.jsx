// De werkplek in de avond, als lijntekening naast het citaat.
export default function StudioDesk() {
  const pink = "#ffb7d5";
  const night = "var(--color-sky-night)";
  return (
    <svg viewBox="0 0 460 284" aria-hidden="true" fill="none" stroke="#cfcbfa" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M13 250h434M95 267h243" />
      <path stroke={pink} d="M52 68v24M40 80h24M395 25v18M386 34h18M309 17v10M304 22h10" />
      <path d="M113 12a30 30 0 1 0 38 38 33 33 0 0 1-38-38Z" fill={pink} stroke="none"/>
      <g fill="#cfcbfa" stroke="none">
        <circle cx="210" cy="27" r="3"/><circle cx="25" cy="130" r="2"/><circle cx="350" cy="54" r="3"/><circle cx="437" cy="92" r="2"/>
      </g>
      <path d="M63 212c1-32-14-50-26-63m26 63q-2-45 21-70" />
      <path fill="#4038f5" d="M60 187Q18 189 15 139Q62 141 60 187ZM63 172Q52 124 90 112Q98 153 63 172Z"/>
      <path fill={night} d="M34 198h55l-8 52H42ZM30 198h63v11H30Z"/>
      <rect x="118" y="71" width="230" height="160" rx="12" fill={night}/>
      <rect x="130" y="83" width="206" height="135" rx="4" fill="#192d63" stroke="none"/>
      <path d="M131 106h204M162 106v111" stroke={night}/>
      {[142,152,162].map(x => <circle key={x} cx={x} cy="95" r="2.5" fill={pink} stroke="none"/>)}
      <g strokeWidth="6">
        <path d="M180 123h46m-29 30h68m-85 44h43" stroke={pink}/>
        <path d="M238 123h45m-86 15h34m12 0h54m-100 44h78"/>
        <path d="M211 168h89" stroke="#8baaff"/>
      </g>
      <path d="M98 231h270q0 18-21 18H119q-21 0-21-18Z" fill={night} />
      <path d="M206 231h54l-5 7h-44Z" fill="#cfcbfa"/>
      <path d="M394 179q12-25 34-48m-34 48q-7-36-16-46"/>
      <path d="M372 138l-6-21 15 16 13 43-9 3ZM408 154l24-33 8 6-24 34Z" fill={pink}/>
      <path d="M369 170h61l-7 80h-47Z" fill="#4038f5"/>
      <path d="M391 197l-10 10 10 10m17-20 10 10-10 10"/>
    </svg>
  );
}
