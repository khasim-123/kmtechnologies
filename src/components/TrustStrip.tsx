import { TRUST_ITEMS } from "../data";

export function TrustStrip() {
  const doubled = [...TRUST_ITEMS, ...TRUST_ITEMS];
  return (
    <div className="trust-strip" aria-hidden="true">
      <div className="trust-track">
        {doubled.map((item, i) => (
          <div key={`${item}-${i}`} className="trust-item">
            <span className="trust-dot" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
