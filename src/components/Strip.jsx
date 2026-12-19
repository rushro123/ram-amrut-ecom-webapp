export default function Strip() {
  return (
    <div className="strip" aria-hidden="true">
      <div className="strip-track">
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i}>100% moringa leaf ✦ Shade-dried ✦ Finely milled ✦</span>
        ))}
      </div>
    </div>
  );
}
