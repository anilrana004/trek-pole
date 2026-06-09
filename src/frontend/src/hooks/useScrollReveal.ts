import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export interface ScrollRevealOptions {
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  start?: string;
  ease?: string;
}

const DEFAULT_OPTIONS: Required<ScrollRevealOptions> = {
  direction: "up",
  distance: 60,
  duration: 0.8,
  delay: 0,
  stagger: 0,
  start: "top 85%",
  ease: "power4.out",
};

function getFromVars(
  direction: "up" | "down" | "left" | "right",
  distance: number,
) {
  switch (direction) {
    case "up":
      return { y: distance, opacity: 0 };
    case "down":
      return { y: -distance, opacity: 0 };
    case "left":
      return { x: distance, opacity: 0 };
    case "right":
      return { x: -distance, opacity: 0 };
  }
}

function getToVars(
  _direction: "up" | "down" | "left" | "right",
  duration: number,
  delay: number,
  ease: string,
  start: string,
  stagger: number,
) {
  const base = {
    x: 0,
    y: 0,
    opacity: 1,
    duration,
    delay,
    ease,
    scrollTrigger: {
      trigger: null as unknown as Element,
      start,
      markers: false,
    },
  };

  if (stagger > 0) {
    return { ...base, stagger };
  }

  return base;
}

export function useScrollReveal<T extends HTMLElement>(
  options: ScrollRevealOptions = {},
) {
  const ref = useRef<T>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: options is stable on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = ref.current;
    if (!el) return;

    const opts = { ...DEFAULT_OPTIONS, ...options };
    const fromVars = getFromVars(opts.direction, opts.distance);
    const toVarsBase = getToVars(
      opts.direction,
      opts.duration,
      opts.delay,
      opts.ease,
      opts.start,
      opts.stagger,
    );

    const targets =
      opts.stagger > 0 ? (el.children as unknown as HTMLElement[]) : [el];

    const newTriggers: ScrollTrigger[] = [];

    for (const target of targets) {
      const toVars = {
        ...toVarsBase,
        scrollTrigger: {
          ...toVarsBase.scrollTrigger,
          trigger: target,
        },
      };
      gsap.fromTo(target, fromVars, toVars);
      const st = ScrollTrigger.getById(
        (target as HTMLElement).dataset.scrollTriggerId || "",
      );
      if (st) newTriggers.push(st);
    }

    // Collect all ScrollTriggers created for this element tree
    const allST = ScrollTrigger.getAll();
    for (const t of allST) {
      if (
        targets.includes(t.trigger as HTMLElement) &&
        !triggersRef.current.includes(t)
      ) {
        triggersRef.current.push(t);
      }
    }

    return () => {
      for (const t of triggersRef.current) {
        t.kill();
      }
      triggersRef.current = [];
    };
  }, []);

  return ref;
}

export interface CountUpOptions {
  duration?: number;
  delay?: number;
  start?: string;
  ease?: string;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

export function useCountUp<T extends HTMLElement>(
  endValue: number,
  options: CountUpOptions = {},
) {
  const ref = useRef<T>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: options is stable on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (ref.current) {
        ref.current.textContent = formatNumber(
          endValue,
          options.decimals ?? 0,
          options.prefix ?? "",
          options.suffix ?? "",
        );
      }
      return;
    }

    const el = ref.current;
    if (!el) return;

    const obj = { val: 0 };
    const duration = options.duration ?? 1.8;
    const delay = options.delay ?? 0;
    const ease = options.ease ?? "power2.out";
    const start = options.start ?? "top 80%";
    const decimals = options.decimals ?? 0;
    const prefix = options.prefix ?? "";
    const suffix = options.suffix ?? "";

    const tween = gsap.to(obj, {
      val: endValue,
      duration,
      delay,
      ease,
      scrollTrigger: {
        trigger: el,
        start,
        markers: false,
        onEnter: () => {
          tween.play();
        },
      },
      onUpdate: () => {
        if (el) {
          el.textContent = formatNumber(obj.val, decimals, prefix, suffix);
        }
      },
    });

    tween.pause();
    triggerRef.current = tween.scrollTrigger as ScrollTrigger;

    return () => {
      tween.kill();
      if (triggerRef.current) {
        triggerRef.current.kill();
        triggerRef.current = null;
      }
    };
  }, [endValue]);

  return ref;
}

function formatNumber(
  val: number,
  decimals: number,
  prefix: string,
  suffix: string,
): string {
  const formatted =
    decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString();
  return `${prefix}${formatted}${suffix}`;
}
