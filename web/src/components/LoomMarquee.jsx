const ITEMS = [
  'CHANGE · CONVERT · CREATE',
  'TEXTILE MANUFACTURING · SURAT, INDIA',
  'ESTABLISHED 1989',
  'HOME FURNISHING · DRESS MATERIAL · SHIRTING · FABRICS',
  'WATER-JET & RAPIER WEAVING',
  'QUALITY & SAMPLING EXCELLENCE',
];

export default function LoomMarquee() {
  return (
    <div className="loom-marquee" aria-label="Ashima Fabrics highlights">
      <div className="loom-marquee-track">
        {[...ITEMS, ...ITEMS].map((text, idx) => (
          <span key={idx} className="loom-marquee-item">
            {text}
            <span className="loom-dot" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
