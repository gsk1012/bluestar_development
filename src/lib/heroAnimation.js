import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// De GSAP-tijdlijnen van de homepage-hero (zie components/Hero.jsx). Staat in een
// eigen module zodat GSAP alleen op de homepage wordt geladen, niet op elke pagina.
// Geeft een opruimfunctie terug.
export function runHeroAnimation(root, done) {
  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Kwam de bundle pas na het vangnet uit index.html binnen, dan staat de
        // eindstand al in beeld: de opening dan overslaan in plaats van alles
        // weer te verbergen en opnieuw te tonen.
        // Alleen openen als je bovenaan de hero staat: niet bij een anker
        // (/#faq) of als de browser de pagina al naar beneden heeft gescrold.
        const offTop = window.scrollY > 40 || location.hash.length > 1;
        let cleanup;
        if (window.__heroIntroExpired || offTop) done();
        else {
          // Het logo uit de navbar begint groot in het midden van het scherm
          // en glijdt dan naar zijn plek; de rest van de balk komt daarna op.
          const brand = document.querySelector(".site-header .brand");
          const barRest = document.querySelectorAll(".site-nav__bar > :not(.brand)");
          const r = brand?.getBoundingClientRect();
          const big = window.innerWidth < 640 ? 1.7 : 2.4;
          const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onStart: done });

          if (brand && r) {
            tl.fromTo(
              brand,
              {
                x: window.innerWidth / 2 - (r.left + r.width / 2),
                y: window.innerHeight * 0.44 - (r.top + r.height / 2),
                scale: big * 0.85,
                autoAlpha: 0,
                transformOrigin: "50% 50%",
              },
              { scale: big, autoAlpha: 1, duration: 0.6, ease: "power2.out" },
              0,
            )
              .to(brand, { x: 0, y: 0, scale: 1, duration: 1.1, ease: "power3.inOut" }, 0.85)
              .set(brand, { clearProps: "transform,opacity,visibility" })
              .fromTo(
                barRest,
                { y: -8, autoAlpha: 0 },
                { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08, clearProps: "transform,opacity,visibility" },
                1.75,
              );
          }

          // De wolken gaan open terwijl het logo naar boven vliegt.
          const o = brand ? 0.7 : 0;
          tl
            .fromTo(
              ".home-hero__sky",
              { scale: 1.14 },
              { scale: 1, duration: 3.2, ease: "power2.out" },
              o,
            )
            .fromTo(
              ".home-hero__cloud--left",
              { xPercent: 38, scale: 1.25, autoAlpha: 0.95 },
              { xPercent: 0, scale: 1, autoAlpha: 1, duration: 2.8 },
              o,
            )
            .fromTo(
              ".home-hero__cloud--right",
              { xPercent: -38, scale: 1.25, autoAlpha: 0.95 },
              { xPercent: 0, scale: 1, autoAlpha: 1, duration: 2.8 },
              o,
            )
            .fromTo(
              ".home-hero__bank",
              { yPercent: 18 },
              { yPercent: 0, duration: 2.6 },
              o + 0.2,
            )
            .fromTo(
              ".home-hero__content > *",
              { y: 28, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 1, stagger: 0.12 },
              o + 1.1,
            )
            // De ster gloeit rustig aan, zoals een ster die helderder wordt.
            .fromTo(
              ".home-hero__star",
              { scale: 0.5, autoAlpha: 0 },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 1.4,
                ease: "power2.out",
                clearProps: "transform,opacity,visibility",
              },
              o + 1.6,
            );

          // Scrolt de bezoeker tijdens de opening (of zet de browser de
          // scrollpositie later terug), dan meteen naar de eindstand.
          const skip = () => {
            if (window.scrollY > 40) {
              tl.progress(1);
              window.removeEventListener("scroll", skip);
            }
          };
          window.addEventListener("scroll", skip, { passive: true });
          tl.eventCallback("onComplete", () => window.removeEventListener("scroll", skip));
          cleanup = () => window.removeEventListener("scroll", skip);
        }

        // Bij scrollen: de wolken schuiven verder open, de bank zakt, de lucht
        // blijft staan. De tekst vervaagt; de ster hoort
        // bij de lucht en blijft.
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          })
          .to(
            ".home-hero__clouds-scroll--left",
            { xPercent: -30, yPercent: 10 },
            0,
          )
          .to(
            ".home-hero__clouds-scroll--right",
            { xPercent: 30, yPercent: 10 },
            0,
          )
          .to(".home-hero__bank-scroll", { yPercent: 25 }, 0)
          .to(".home-hero__content", { yPercent: -12, autoAlpha: 0.2 }, 0);

        return () => cleanup?.();
    });

    mm.add("(prefers-reduced-motion: reduce)", done);
  }, root);
  return () => ctx.revert();
}
