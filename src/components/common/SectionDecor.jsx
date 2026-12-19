// Vài vật thể kính lơ lửng, dùng lại style của Hero để các section đồng bộ.
export default function SectionDecor() {
  return (
    <div className="section-decor" aria-hidden="true">
      <i className="hero-object hero-object--sphere" />
      <i className="hero-object hero-object--ring" />
      <i className="hero-object hero-object--cube cube--rose" />
    </div>
  );
}
