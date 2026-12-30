import { useEffect, useRef, useState } from "react";

// عدّاد يتحرك من صفر للرقم عند ظهوره
function Counter({ target, suffix = "" }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / 1400, 1);
        setValue(Math.round(target * progress));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <strong ref={ref}>{value}{suffix}</strong>;
}

export default function Stats() {
  return (
    <section className="stats">
      <div><Counter target={3} suffix="+" /><span>Featured projects</span></div>
      <div><Counter target={48} /><span>Exercises in FitGym</span></div>
      <div><Counter target={14} suffix="+" /><span>Tools & technologies</span></div>
      <div><Counter target={2} /><span>Platforms — Web & Android</span></div>
    </section>
  );
}
