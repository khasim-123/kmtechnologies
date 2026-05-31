export function PlacementStrip() {
  return (
    <div className="placement-strip">
      <div className="placement-strip-inner">
        {[["500+", "Students Trained & Placed"], ["₹3–8 LPA", "Avg. Starting Package"], ["2–3 Months", "Avg. Time to First Job"], ["4.9 ⭐", "Average Student Rating"]].map(([big, label]) => (
          <div key={label} className="plst">
            <div className="plst-big">{big}</div>
            <div className="plst-label">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
