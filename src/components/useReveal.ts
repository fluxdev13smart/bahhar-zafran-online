import { useEffect } from "react";

/** Fades blocks in as they scroll into view. Without JavaScript everything simply stays visible. */
const useReveal = () => {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("reveal-wait");
        observer.unobserve(entry.target);
      }),
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add("reveal-wait");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
};

export default useReveal;
