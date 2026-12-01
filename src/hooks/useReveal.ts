import { useCallback, useEffect, useRef, useState } from "react";

/** Returns a callback ref to attach to any element and a CSS class string ("reveal" | "reveal visible"). */
export function useReveal<T extends Element = HTMLElement>() {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [visible, setVisible] = useState(false);

  const ref = useCallback((element: T | null) => {
    observerRef.current?.disconnect();
    observerRef.current = null;

    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observerRef.current = observer;
    observer.observe(element);
  }, []);

  useEffect(() => {
    return () => {
      observerRef.current?.disconnect();
      observerRef.current = null;
    };
  }, []);

  return { ref, cls: visible ? "reveal visible" : "reveal" } as const;
}
