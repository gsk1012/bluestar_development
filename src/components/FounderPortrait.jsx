export default function FounderPortrait({ founder }) {
  return (
    <figure className="portrait">
      <img
        src={founder.photo}
        alt={founder.photoAlt}
        width="800"
        height="1000"
        loading="lazy"
        decoding="async"
        className="portrait__photo"
      />
      <figcaption className="portrait__plate">
        <span className="block font-bold leading-tight">
          {founder.name}
        </span>
        <span className="mt-0.5 block text-[0.9375rem] leading-snug text-ink-soft">
          {founder.role}
        </span>
      </figcaption>
    </figure>
  );
}
