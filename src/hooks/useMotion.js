import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
/** Page entrance + scroll reveals. Skipped for prefers-reduced-motion. */
export default function useMotion(rootRef) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.timeline()
        .from('.ann', { yPercent: -100, duration: .5, ease: 'power3.out' })
        .from('.hero h1 .l span', { yPercent: 110, duration: .9, stagger: .12, ease: 'power4.out' }, '-=.2')
        .from('.hero .br,.hero .cat,.hero p.d,.cr', { opacity: 0, y: 18, duration: .6, stagger: .08, ease: 'power3.out' }, '-=.6')
        .from('.hv .ph', { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'power4.out' }, '-=.9')
        .from('.bd', { x: -30, opacity: 0, duration: .6, ease: 'power3.out' }, '-=.3');
      if (!matchMedia('(pointer:coarse)').matches)
        gsap.to('.hv .ph', { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.hero', scrub: true, start: 'top top', end: 'bottom top' } });
      gsap.utils.toArray('.hd,.in>div,.sc,.pf-item,.fg>div,.kc,.rempty,.mq,.cb,.ft>div').forEach((el) =>
        gsap.from(el, { y: 36, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
      gsap.from('.fw', { scale: 0, duration: .6, delay: 1.4, ease: 'back.out(2)' });
    }, rootRef);
    return () => ctx.revert();
  }, [rootRef]);
}
