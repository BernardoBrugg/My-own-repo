"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { motion, useSpring } from "framer-motion";
import { useMouse } from "@/components/providers/MouseProvider";

interface ReactiveElementProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
  as?: React.ElementType;
}

export const ReactiveElement = ({
  children,
  strength = 15,
  className = "",
  as: Component = "div",
}: ReactiveElementProps) => {
  const { x, y } = useMouse();
  const ref = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const dX = useSpring(0, { stiffness: 150, damping: 15 });
  const dY = useSpring(0, { stiffness: 150, damping: 15 });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        if (!entry.isIntersecting) {
          dX.set(0);
          dY.set(0);
        }
      },
      { rootMargin: "320px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [dX, dY]);

  useEffect(() => {
    const update = () => {
      const element = ref.current;
      if (!element || !visible.current) return;

      const rect = element.getBoundingClientRect();
      const distX = x.get() - (rect.left + rect.width / 2);
      const distY = y.get() - (rect.top + rect.height / 2);
      const dist = Math.hypot(distX, distY);
      const radius = 300;

      if (dist > 0 && dist < radius) {
        const push = ((radius - dist) / radius) * strength;
        dX.set((distX / dist) * push);
        dY.set((distY / dist) * push);
      } else {
        dX.set(0);
        dY.set(0);
      }
    };

    // MouseProvider updates x immediately before y, so subscribing to y runs
    // once per animation frame with both coordinates already synchronized.
    return y.on("change", update);
  }, [strength, x, y, dX, dY]);

  const MotionComponent = useMemo(() => motion(Component), [Component]);

  return (
    // eslint-disable-next-line
    <MotionComponent ref={ref} className={className} style={{ x: dX, y: dY }}>
      {children}
    </MotionComponent>
  );
};
