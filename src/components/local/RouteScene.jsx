import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Heading from "../Heading";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Werkgebieden: een korte toelichting en een praktische tip naast een foto van
// de stad. Elk blok komt op zodra het in beeld scrolt; zonder script of met verminderde beweging staat
// alles er meteen.
export default function RouteScene({ city, story, photo }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const image = root.current.querySelector(".route__photo");
        if (image) {
          gsap.from(image, {
            xPercent: -100,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 20%", scrub: 0.5 },
          });
        }
        root.current.querySelectorAll(".route__step").forEach((step) => {
          gsap.from(step, {
            autoAlpha: 0,
            y: 24,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: { trigger: step, start: "top 85%" },
          });
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="route" aria-labelledby={`route-${city}`}>
      <div className="wrap route__inner">
        <div>
          <Heading id={`route-${city}`} parts={story.heading} className="route__title" />
          <p className="route__step route__intro">{story.intro}</p>
          {[story.tip, story.more].map((block) => (
            <div key={block.title} className="route__step route__tip">
              <h3>{block.title}</h3>
              <p>{block.text}</p>
            </div>
          ))}
        </div>
        {photo && (
          <img
            className="route__photo"
            src={photo.src}
            srcSet={photo.srcSet?.map((s) => `${s.src} ${s.width}w`).join(", ")}
            sizes="(min-width: 48rem) 40vw, 100vw"
            alt=""
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
    </section>
  );
}
