import { motion, useTransform } from "motion/react";

// Cuộn tới thì mỗi badge phóng ra một góc rồi biến mất
function Flyer({ index, progress, reduced, children }) {
  const side = index % 2 ? 1 : -1;
  const vertical = index < 2 ? -1 : 1;
  const x = useTransform(progress, [0.14, 0.44], ["0vw", `${side * 45}vw`]);
  const y = useTransform(progress, [0.14, 0.44], ["0vh", `${vertical * 55}vh`]);
  const rotate = useTransform(progress, [0.14, 0.44], [0, side * 60]);
  const visibility = useTransform(progress, (value) => (value > 0.44 ? "hidden" : "inherit"));
  return (
    <motion.div className="badge-flyer" style={reduced ? undefined : { x, y, rotate, visibility }}>
      {children}
    </motion.div>
  );
}

// Bốn badge đứng cân hai bên tiêu đề
export function Orbit({ badges, icons, progress, reduced }) {
  return (
    <div className="orbit" aria-hidden="true">
      {badges.map((badge, i) => (
        <Flyer key={i} index={i} progress={progress} reduced={reduced}>
          <span className={`sky-badge badge-spot badge-spot--${i + 1}`}>
            <img src={icons[i % icons.length]} alt="" />
            {badge}
          </span>
        </Flyer>
      ))}
    </div>
  );
}

// Các "mảnh công việc" của marketer, vẽ bằng CSS nên không cần ảnh
const post = (
  <><b className="mk-avatar" /><b className="mk-line" /><b className="mk-photo" /><span>♥ 💬 ↗</span></>
);
const chart = (
  <><small>Growth ↗</small><svg viewBox="0 0 120 60"><path d="M4 54 30 40 52 46 80 22 116 6" /></svg></>
);
const calendar = (
  <><small>Content plan</small><div className="mk-grid">{Array.from({ length: 14 }, (_, i) => <b key={i} />)}</div></>
);
const search = <span>🔍 audience insight<b className="mk-caret" /></span>;
const comment = <><b className="mk-avatar" /><span>Love this idea! ✨</span></>;
const video = <><b className="mk-photo mk-play">▶</b><b className="mk-line" /></>;

export const SIDES = [
  [["post", post], ["search", search], ["calendar", calendar]],
  [["chart", chart], ["comment", comment], ["video", video]]
];