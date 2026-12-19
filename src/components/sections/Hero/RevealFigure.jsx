import { useEffect, useRef } from "react";

// Hai lớp ảnh chồng nhau; rê chuột (hoặc kéo ngón tay) để "xoá" lớp trước và lộ lớp sau.
// Vẽ bằng canvas theo hiệu ứng cọ loang: mỗi nét nhỏ dần rồi tan.
const LIFE = 1100;

const loadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.src = src;
  });

export default function RevealFigure({ front, back, alt, onTouchMode, reduced }) {
  const figure = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const host = figure.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const mask = document.createElement("canvas");
    const mctx = mask.getContext("2d");
    const buffer = document.createElement("canvas");
    const bctx = buffer.getContext("2d");
    const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");

    let frontImg = null;
    let backImg = null;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let last = null;
    let lastMove = 0;
    let autoT = 0;
    let visible = true;
    let raf = 0;
    let morph = 0;
    let coarse = touchQuery.matches;
    const stamps = [];
    let dirty = true;
    const bg = host.closest("section").querySelector(".reveal-bg");

    onTouchMode?.(coarse);
    const syncTouch = () => { coarse = touchQuery.matches; onTouchMode?.(coarse); };
    touchQuery.addEventListener("change", syncTouch);

    Promise.all([loadImage(front), loadImage(back)]).then(([f, b]) => {
      frontImg = f;
      backImg = b;
      canvas.classList.add("ready");
      dirty = true;
    });

    const resize = () => {
      const box = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = box.width;
      H = box.height;
      canvas.width = mask.width = buffer.width = Math.round(W * dpr);
      canvas.height = mask.height = buffer.height = Math.round(H * dpr);
    };

    // ảnh cùng tỉ lệ nên chỉ cần phủ kín, neo đáy để hai lớp khớp nhau
    const drawCover = (c, img) => {
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = canvas.width / canvas.height;
      let dw;
      let dh;
      if (ir > cr) { dh = canvas.height; dw = dh * ir; } else { dw = canvas.width; dh = dw / ir; }
      c.drawImage(img, (canvas.width - dw) / 2, canvas.height - dh, dw, dh);
    };

    const addStamp = (x, y, now) => {
      const base = Math.max(W, 260) * (coarse ? 0.15 : 0.12);
      const lobes = [];
      const n = 3 + ((Math.random() * 3) | 0);
      for (let i = 0; i < n; i += 1) {
        const a = Math.random() * Math.PI * 2;
        const d = Math.random() * base * 0.45;
        lobes.push({ dx: Math.cos(a) * d, dy: Math.sin(a) * d, r: base * (0.45 + Math.random() * 0.55) });
      }
      if (stamps.length > 90) stamps.shift();
      stamps.push({ x, y, t: now, lobes });
    };

    const pointerTo = (clientX, clientY, now) => {
      const box = host.getBoundingClientRect();
      const x = clientX - box.left;
      const y = clientY - box.top;
      if (last) {
        const dist = Math.hypot(x - last.x, y - last.y);
        const step = Math.max(W, 260) * 0.04;
        const n = Math.min(40, Math.floor(dist / step));
        for (let i = 1; i <= n; i += 1) addStamp(last.x + ((x - last.x) * i) / n, last.y + ((y - last.y) * i) / n, now);
      }
      addStamp(x, y, now);
      last = { x, y };
      lastMove = now;
    };

    const section = host.closest("section");
    const onMove = (e) => pointerTo(e.clientX, e.clientY, performance.now());
    const onLeave = () => { last = null; };
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerdown", onMove);
    section.addEventListener("pointerleave", onLeave);

    // màn hình cảm ứng chưa chạm: tự lượn để người xem thấy hiệu ứng
    const autoWander = (now) => {
      if (reduced || now - lastMove < 2500) return;
      autoT += 0.016;
      const x = W * (0.5 + Math.sin(autoT * 1.3) * 0.28);
      const y = H * (0.34 + Math.sin(autoT * 0.9 + 1) * 0.22);
      if (last && Math.hypot(x - last.x, y - last.y) > W * 0.02) { addStamp(x, y, now); last = { x, y }; }
      else if (!last) last = { x, y };
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (!visible || !frontImg) return;
      if (coarse) autoWander(now);
      while (stamps.length && now - stamps[0].t > LIFE) stamps.shift();

      mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mctx.clearRect(0, 0, W, H);
      mctx.fillStyle = "#000";
      for (const s of stamps) {
        const k = 1 - (now - s.t) / LIFE;
        const scale = k < 0.75 ? k / 0.75 : 1;
        if (scale <= 0) continue;
        for (const l of s.lobes) {
          mctx.beginPath();
          mctx.arc(s.x + l.dx * scale, s.y + l.dy * scale, l.r * scale ** 0.8, 0, Math.PI * 2);
          mctx.fill();
        }
      }

      const target = Math.min(1, stamps.length / 16);
      if (Math.abs(target - morph) > 0.004) {
        morph += (target - morph) * 0.05;
        bg?.style.setProperty("--morph", morph.toFixed(3));
      }
      // không có nét cọ và đã vẽ xong lớp trước thì khỏi vẽ lại
      if (!stamps.length && !dirty) return;
      dirty = !!stamps.length;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawCover(ctx, frontImg);
      if (stamps.length) {
        ctx.globalCompositeOperation = "destination-out";
        ctx.drawImage(mask, 0, 0);
        ctx.globalCompositeOperation = "source-over";
        bctx.globalCompositeOperation = "source-over";
        bctx.clearRect(0, 0, buffer.width, buffer.height);
        bctx.drawImage(mask, 0, 0);
        bctx.globalCompositeOperation = "source-in";
        drawCover(bctx, backImg);
        ctx.drawImage(buffer, 0, 0);
      }
    };

    const watcher = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    watcher.observe(host);
    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      watcher.disconnect();
      window.removeEventListener("resize", resize);
      touchQuery.removeEventListener("change", syncTouch);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerdown", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [front, back, onTouchMode, reduced]);

  return (
    <div className="reveal-figure" ref={figure}>
      <img src={front} alt={alt} />
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}