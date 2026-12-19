import useInView from "../hooks/useInView";

// Headline whose words fade in one after another.
export default function Headline({ text, as: Tag = "h2", className = "" }) {
  const [ref, seen] = useInView(0.3);
  return (
    <Tag ref={ref} className={`headline ${seen ? "in" : ""} ${className}`} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden="true" className="word" style={{ transitionDelay: `${i * 90}ms` }}>{w}&nbsp;</span>
      ))}
    </Tag>
  );
}
