import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";

// Ô tìm kiếm tự gõ, gõ xong thì gọi onDone để mở tiêu đề
export default function SearchIntro({ query, done, onDone, reduced }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduced) { onDone(); return undefined; }
    if (done || !inView) return undefined;
    const timer = setTimeout(
      () => (count < query.length ? setCount(count + 1) : onDone()),
      count < query.length ? 70 : 450
    );
    return () => clearTimeout(timer);
  }, [inView, count, done, reduced, query, onDone]);

  return (
    <motion.div ref={ref} className="search-intro" aria-hidden="true" initial={false} animate={{ y: done ? "0vh" : "20vh", scale: done ? 0.8 : 1.15 }} transition={{ type: "spring", stiffness: 120, damping: 18 }}>
      <span>🔍</span>
      <span className="search-text">{done || reduced ? query : query.slice(0, count)}{!done && <b className="mk-caret" />}</span>
      <span className="search-enter">↵</span>
    </motion.div>
  );
}