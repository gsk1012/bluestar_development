import { Canal } from "./Street";

const ink = "var(--color-sky-night)";
const blue = "var(--color-brand)";
const lilac = "var(--color-on-dark-soft)";

function Detail({ feature }) {
  switch (feature) {
    case 1:
      return <g transform="translate(308 106)">
        <rect width="79" height="146" rx="14" strokeWidth="5" />
        <path d="M29 7h21M26 137h27" strokeWidth="4" />
        <g transform="translate(2 22) scale(.34)"><Canal /></g>
        <path d="M13 90h52M13 99h37" strokeWidth="5" />
        <rect x="11" y="111" width="36" height="12" rx="6" fill={blue} stroke="none" />
      </g>;
    case 2:
      return <g transform="translate(122 168) rotate(-5)">
        <rect width="278" height="70" rx="12" />
        <circle cx="27" cy="24" r="8" />
        <path d="M33 30l7 7M51 25h188" />
        <path d="M21 50h78" stroke={blue} strokeWidth="7" />
        <path d="M113 50h115" stroke={lilac} strokeWidth="7" />
      </g>;
    case 3:
      return <g transform="translate(224 165) rotate(-5)">
        <rect width="163" height="79" rx="12" />
        <text x="15" y="54" fontSize="32" fill={ink} stroke="none">Aa</text>
        <text x="68" y="56" fontSize="56" fontWeight="700" fill={blue} stroke="none">Aa</text>
      </g>;
    case 4:
      return <g transform="translate(296 137)">
        <path d="M17 53V30a25 25 0 0 1 50 0v23" strokeWidth="12" fill="none" />
        <rect y="40" width="84" height="68" rx="12" fill={blue} />
        <circle cx="42" cy="68" r="9" stroke="none" />
        <path d="M42 70v15" stroke="white" strokeWidth="7" />
      </g>;
    case 5:
      return <g transform="translate(240 148) rotate(-5)">
        <path d="M0 94V0h51l14 14h76v80Z" fill={blue} />
        <path d="M11 80V24h114v56Z" />
        <path d="M0 94l15-55h141l-15 55Z" fill={lilac} />
      </g>;
    default:
      return <g transform="translate(194 184) rotate(-6)">
        <rect width="190" height="59" rx="12" />
        {[ink, blue, lilac, "white"].map((fill, i) => (
          <circle key={fill} cx={30 + i * 43} cy="30" r="15" fill={fill} strokeWidth="2" />
        ))}
        <path d="M77 36l8 49 12-15 18-3Z" fill={ink} stroke="white" />
      </g>;
  }
}

export default function WebsitePreview({ feature }) {
  return (
    <svg viewBox="0 0 420 278" aria-hidden="true" className="ed-preview"
      stroke={ink} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" fill="white">
      <g transform="translate(14 18) rotate(-3 174 104)">
        <rect x="-7" y="8" width="348" height="208" rx="14" fill={blue} />
        <rect width="348" height="208" rx="14" />
        <path d="M0 32h348" />
        {[17,31,45].map(x => <circle key={x} cx={x} cy="16" r="4" fill={blue} stroke="none" />)}
        <path d="M91 16h163" stroke={lilac} strokeWidth="9" />
        <path d="M29 76h113M29 94h77" strokeWidth="11" />
        <path d="M27 120h110M27 131h86" strokeWidth="5" stroke={lilac} />
        <rect x="24" y="151" width="76" height="23" rx="11.5" fill={blue} stroke="none" />
        <g transform="translate(158 51) scale(.81)"><Canal /></g>
      </g>
      <g className="ed-preview__detail" key={feature}><Detail feature={feature} /></g>
    </svg>
  );
}
