export default function Photo({ src, alt, className = "" }) {
  return src ? (
    <img src={src} alt={alt} className={`photo ${className}`} loading="lazy" />
  ) : (
    <div className={`photo ph ${className}`} role="img" aria-label={alt}><span>{alt}</span></div>
  );
}
