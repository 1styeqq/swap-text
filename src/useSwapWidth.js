import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "./motion.js";

/* düğme ya da link içeriği değişince genişliği aniden sıçramaz: eski genişlikten
   yeniye kayar. kutu tween boyunca taşanı keser, böylece yazı dışarı sarkmaz;
   sonradan gelen öğeler (adım noktası gibi) birlikte kayar.
   ref: genişliği değişecek öğe. text: genişliği belirleyen içerik. */
export default function useSwapWidth(ref, text, duration = 0.6) {
  const settled = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    // tween sürüyorsa görünen genişlik inline değerdir; yoksa son yerleşen genişlik
    const from = el.style.width
      ? el.getBoundingClientRect().width
      : settled.current;
    gsap.killTweensOf(el);
    gsap.set(el, { clearProps: "width,overflow" });
    const to = el.getBoundingClientRect().width;
    settled.current = to;
    if (from == null || Math.abs(from - to) < 0.5 || prefersReducedMotion()) return;
    gsap.fromTo(
      el,
      { width: from, overflow: "hidden" },
      {
        width: to,
        duration,
        ease: "rearrange",
        clearProps: "width,overflow",
      },
    );
  }, [text]); // eslint-disable-line react-hooks/exhaustive-deps
}
