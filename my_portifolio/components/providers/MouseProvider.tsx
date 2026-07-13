"use client";

import React, { createContext, useContext, useEffect, useRef } from "react";
import { useMotionValue, MotionValue } from "framer-motion";

interface MouseContextType {
  x: MotionValue<number>;
  y: MotionValue<number>;
}

const MouseContext = createContext<MouseContextType | null>(null);

export const useMouse = () => {
  const context = useContext(MouseContext);
  if (!context) {
    throw new Error("useMouse must be used within a MouseProvider");
  }
  return context;
};

export const MouseProvider = ({ children }: { children: React.ReactNode }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const frame = useRef<number | null>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      pointer.current = { x: event.clientX, y: event.clientY };
      if (frame.current !== null) return;

      frame.current = requestAnimationFrame(() => {
        x.set(pointer.current.x);
        y.set(pointer.current.y);
        frame.current = null;
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [x, y]);

  return (
    <MouseContext.Provider value={{ x, y }}>
      {children}
    </MouseContext.Provider>
  );
};
