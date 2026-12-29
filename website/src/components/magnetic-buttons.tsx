"use client";

import { useEffect } from "react";

type MagneticState = {
  element: HTMLElement;
  targetX: number;
  targetY: number;
};

export function MagneticButtons() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canMagnetic = () => finePointer.matches || navigator.maxTouchPoints === 0;
    if (!canMagnetic() || reduceMotion.matches) return;

    const states = new Map<HTMLElement, MagneticState>();

    const getState = (element: HTMLElement) => {
      const existing = states.get(element);
      if (existing) return existing;

      const state: MagneticState = {
        element,
        targetX: 0,
        targetY: 0,
      };
      states.set(element, state);
      return state;
    };

    const move = (event: PointerEvent) => {
      if (!canMagnetic() || reduceMotion.matches) return;

      const target = (event.target as Element | null)?.closest<HTMLElement>(
        "button, a[href]",
      );
      if (!target || target.closest("[data-no-magnetic]")) return;

      const rect = target.getBoundingClientRect();
      const state = getState(target);
      state.targetX = (event.clientX - (rect.left + rect.width / 2)) * 0.18;
      state.targetY = (event.clientY - (rect.top + rect.height / 2)) * 0.18;

      target.style.transition =
        "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)";
      target.style.transform = `translate3d(${state.targetX}px, ${state.targetY}px, 0)`;
    };

    const leave = (event: PointerEvent) => {
      if (!canMagnetic() || reduceMotion.matches) return;

      const target = (event.target as Element | null)?.closest<HTMLElement>(
        "button, a[href]",
      );
      if (!target) return;

      const state = states.get(target);
      if (!state) return;
      if (target.contains(event.relatedTarget as Node | null)) return;

      state.targetX = 0;
      state.targetY = 0;
      target.style.transform = "translate3d(0, 0, 0)";
    };

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave, { passive: true });

    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave);

      for (const state of states.values()) {
        state.element.style.transition = "";
        state.element.style.transform = "translate3d(0, 0, 0)";
      }
      states.clear();
    };
  }, []);

  return null;
}