import { useEffect, useRef } from "react";
import type { MotionMode } from "./Header";
import { clamp } from "@/utils/clamp";

type Props = {
  motion: MotionMode;
};

/**
 * OrbVisual
 * - 3D feel tanpa library (CSS gradients + transform)
 * - Parallax halus mengikuti pointer
 * - Sinkron rotasi/lighting dengan scroll (feel “4D”: 3D + time/scroll)
 */
export default function OrbVisual({ motion }: Props) {
  const areaRef = useRef<HTMLDivElement | null>(null);
  const orbRef = useRef<HTMLDivElement | null>(null);

  const pointerRef = useRef({ x: 0.5, y: 0.35 });
  const rafRef = useRef<number | null>(null);

  function getScrollProgress(): number {
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || document.body.scrollTop;
    const scrollHeight = doc.scrollHeight - doc.clientHeight;
    return scrollHeight > 0 ? scrollTop / scrollHeight : 0;
  }

  function resetOrb() {
    const orb = orbRef.current;
    if (!orb) return;
    orb.style.setProperty("--rx", "0deg");
    orb.style.setProperty("--ry", "0deg");
    orb.style.setProperty("--rz", "0deg");
    orb.style.setProperty("--shine-x", "54%");
    orb.style.setProperty("--shine-y", "34%");
  }

  function updateOrb() {
    rafRef.current = null;
    const orb = orbRef.current;
    if (!orb) return;

    if (motion === "off") {
      resetOrb();
      return;
    }

    const p = getScrollProgress();

    // kontribusi scroll
    const scrollY = p * 220;
    const scrollX = p * 120 - 60;
    const scrollZ = p * 36;

    // kontribusi pointer
    const ptr = pointerRef.current;
    const tiltY = (ptr.x - 0.5) * 26;
    const tiltX = (0.5 - ptr.y) * 18;

    const rx = tiltX + scrollX * 0.22;
    const ry = tiltY + scrollY * 0.28;
    const rz = scrollZ;

    orb.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    orb.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    orb.style.setProperty("--rz", `${rz.toFixed(2)}deg`);

    const shineX = clamp(40 + ptr.x * 26 + p * 10, 34, 74);
    const shineY = clamp(18 + ptr.y * 24, 16, 62);
    orb.style.setProperty("--shine-x", `${shineX.toFixed(1)}%`);
    orb.style.setProperty("--shine-y", `${shineY.toFixed(1)}%`);
  }

  function requestUpdate() {
    if (rafRef.current != null) return;
    rafRef.current = window.requestAnimationFrame(updateOrb);
  }

  useEffect(() => {
    const onScroll = () => requestUpdate();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [motion]);

  useEffect(() => {
    const area = areaRef.current;
    if (!area) return;

    const onMove = (e: PointerEvent) => {
      if (motion === "off") return;
      const r = area.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;

      pointerRef.current = { x: clamp(x, 0, 1), y: clamp(y, 0, 1) };
      requestUpdate();
    };

    const onLeave = () => {
      pointerRef.current = { x: 0.5, y: 0.35 };
      requestUpdate();
    };

    area.addEventListener("pointermove", onMove, { passive: true });
    area.addEventListener("pointerleave", onLeave, { passive: true });

    return () => {
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, [motion]);

  useEffect(() => {
    // render awal saat mount & saat motion berubah
    requestUpdate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motion]);

  return (
    <div ref={areaRef} className="hero__visual reveal" aria-label="Visual 3D interaktif">
      <div className="visual-frame" aria-hidden="true"></div>

      <div className="orb-wrap">
        <div ref={orbRef} className="orb" aria-hidden="true"></div>
        <div className="orb-caption">
          3D Visual • Sinkron scroll (feel “4D”) • Bisa dimatikan via tombol 
        </div>
      </div>
    </div>
  );
}
