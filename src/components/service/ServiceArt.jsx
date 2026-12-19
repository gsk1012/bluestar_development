const navy = "var(--color-sky-night)";
const blue = "var(--color-brand)";
const pale = "var(--color-on-dark-soft)";

function Paper() {
  return (
    <g>
      <rect width="146" height="170" rx="9" />
      <path d="M22 30h62" stroke={blue} strokeWidth="10" />
      <path d="M22 59h98M22 76h78M22 93h88M22 110h60" strokeWidth="6" stroke={pale} />
      <path d="M75 143q26-37 14 0t18-5l15 5" fill="none" stroke={blue} />
    </g>
  );
}

function Folder() {
  return (
    <g transform="translate(48 55) rotate(-5 140 95)">
      <path d="M0 180V24Q0 10 14 10H95L118 32H258Q272 32 272 46V180Z" fill={blue} />
      <g transform="translate(45 -8) rotate(-9 73 85)"><Paper /></g>
      <g transform="translate(98 -18) rotate(10 73 85)"><Paper /></g>
      <path d="M0 180L19 89Q21 79 32 79H284Q298 79 294 93L276 180Q274 192 261 192H12Q-2 192 0 180Z" fill={pale} />
      <path d="M132 131v-13a17 17 0 0 1 34 0v13" strokeWidth="7" fill="none"/>
      <rect x="121" y="126" width="56" height="42" rx="8" fill={blue}/>
      <path d="M149 142v10" stroke="white" strokeWidth="6"/>
    </g>
  );
}

function Schedule() {
  return (
    <g transform="translate(32 40) rotate(-4 160 90)">
      <rect x="-7" y="9" width="300" height="184" rx="14" fill={pale} />
      <rect width="300" height="184" rx="14" />
      <path d="M0 43h300M60 43v141M120 43v141M180 43v141M240 43v141" stroke={pale} />
      {[38,112,186,260].map(x => <path key={x} d={`M${x} -9v26`} strokeWidth="9"/>)}
      <rect x="15" y="57" width="150" height="26" rx="8" fill={blue} />
      <rect x="77" y="99" width="193" height="26" rx="8" fill={pale} />
      <rect x="131" y="141" width="95" height="26" rx="8" fill={navy} />
      <circle cx="292" cy="164" r="52" fill={blue} />
      <path d="M265 164l18 18 35-39" fill="none" stroke="white" strokeWidth="9" />
    </g>
  );
}

function Maintenance() {
  return (
    <g transform="translate(35 36)">
      {[0, 67, 134].map(y => (
        <g transform={`translate(0 ${y})`} key={y}>
          <rect y="6" width="253" height="55" rx="13" fill={navy} />
          <rect width="253" height="55" rx="13" fill={y === 67 ? pale : "white"} />
          <circle cx="28" cy="27" r="8" fill={blue}/>
          <path d="M53 27h52M193 20v14m14-14v14m14-14v14" strokeWidth="6"/>
        </g>
      ))}
      <path d="M250 45Q284 69 319 70Q325 173 250 202Q175 173 181 70Q216 69 250 45Z" fill={blue}/>
      <path d="M216 119l23 24 45-49" fill="none" stroke="white" strokeWidth="11"/>
    </g>
  );
}

export default function ServiceArt({ kind }) {
  const Drawing = { webapp: Schedule, portal: Folder, maintenance: Maintenance }[kind];
  return (
    <svg className="ed-preview" aria-hidden="true" viewBox="0 0 400 280" fill="white"
      stroke={navy} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <Drawing />
      <path d="M351 31v21m-10-10h20M372 66v10m-5-5h10M20 220v14m-7-7h14" stroke={blue} />
    </svg>
  );
}
