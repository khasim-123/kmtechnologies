import { useState } from "react";
import { ArrowRight, TrendingUp, Users, IndianRupee, Award } from "lucide-react";
import { useBooking } from "../components/BookingModal";

export function RoiCalculator() {
  const { open } = useBooking();
  const [students,    setStudents]    = useState(120);
  const [currentRate, setCurrentRate] = useState(45);
  const [currentSal,  setCurrentSal]  = useState(3.5);
  const [program,     setProgram]     = useState("crt");

  const PROGRAMS: Record<string, { label:string; improvement:number; salaryBoost:number; cost:number }> = {
    crt:       { label:"CRT Training (8 weeks)",       improvement:22, salaryBoost:0.8,  cost:2000  },
    workshops: { label:"Technical Workshops (2 days)", improvement:8,  salaryBoost:0.3,  cost:500   },
    full:      { label:"Full Training Program (3mo)",  improvement:35, salaryBoost:1.5,  cost:8000  },
    placement: { label:"Placement Drive Support",      improvement:18, salaryBoost:0.5,  cost:1500  },
  };

  const prog = PROGRAMS[program];
  const proj = {
    rate: Math.min(95, currentRate + prog.improvement),
    sal:  currentSal + prog.salaryBoost,
  };

  const currentPlaced   = Math.round(students * currentRate / 100);
  const projPlaced      = Math.round(students * proj.rate / 100);
  const addPlaced       = projPlaced - currentPlaced;
  const salaryImpact    = addPlaced * prog.salaryBoost * 100000; // ₹ per year
  const totalCostApprox = students * prog.cost;
  const roi             = totalCostApprox > 0 ? Math.round((salaryImpact / totalCostApprox) * 100) : 0;

  return (
    <div className="roi-page">
      <div className="roi-layout">
        {/* Controls */}
        <div className="roi-controls">
          <div className="roi-ctrl-title">Enter Your College Details</div>

          <div className="roi-field">
            <label>Number of Eligible Students</label>
            <div className="roi-slider-wrap">
              <input type="range" min={30} max={500} value={students} onChange={e=>setStudents(+e.target.value)} className="roi-slider"/>
              <span className="roi-slider-val">{students}</span>
            </div>
          </div>

          <div className="roi-field">
            <label>Current Placement Rate</label>
            <div className="roi-slider-wrap">
              <input type="range" min={10} max={90} value={currentRate} onChange={e=>setCurrentRate(+e.target.value)} className="roi-slider"/>
              <span className="roi-slider-val">{currentRate}%</span>
            </div>
          </div>

          <div className="roi-field">
            <label>Average Starting Salary (LPA)</label>
            <div className="roi-slider-wrap">
              <input type="range" min={2} max={8} step={0.5} value={currentSal} onChange={e=>setCurrentSal(+e.target.value)} className="roi-slider"/>
              <span className="roi-slider-val">₹{currentSal}L</span>
            </div>
          </div>

          <div className="roi-field">
            <label>Select Programme</label>
            <div className="roi-prog-grid">
              {Object.entries(PROGRAMS).map(([id,p]) => (
                <button key={id} className={`roi-prog-btn${program===id?" active":""}`} onClick={()=>setProgram(id)}>
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="roi-results">
          <div className="roi-res-title">Projected Impact</div>

          <div className="roi-compare">
            <div className="roi-cmp-col">
              <div className="roi-cmp-label">Without KM</div>
              <div className="roi-cmp-num roi-cmp-current">{currentPlaced}</div>
              <div className="roi-cmp-sub">students placed</div>
              <div className="roi-cmp-rate">{currentRate}% placement</div>
              <div className="roi-cmp-sal">₹{currentSal}L avg salary</div>
            </div>
            <div className="roi-arrow"><TrendingUp size={32} style={{ color:"var(--success)" }}/></div>
            <div className="roi-cmp-col roi-cmp-col-after">
              <div className="roi-cmp-label">With KM Training</div>
              <div className="roi-cmp-num roi-cmp-after">{projPlaced}</div>
              <div className="roi-cmp-sub">students placed</div>
              <div className="roi-cmp-rate">{proj.rate.toFixed(0)}% placement</div>
              <div className="roi-cmp-sal">₹{proj.sal.toFixed(1)}L avg salary</div>
            </div>
          </div>

          <div className="roi-impact-grid">
            <div className="roi-impact-card">
              <div className="roi-ic-icon" style={{ background:"#EFF6FF", color:"#1A3C6E" }}><Users size={20}/></div>
              <div className="roi-ic-num" style={{ color:"#1A3C6E" }}>+{addPlaced}</div>
              <div className="roi-ic-label">Additional students placed</div>
            </div>
            <div className="roi-impact-card">
              <div className="roi-ic-icon" style={{ background:"#F0FDF4", color:"#059669" }}><TrendingUp size={20}/></div>
              <div className="roi-ic-num" style={{ color:"#059669" }}>+{prog.improvement}%</div>
              <div className="roi-ic-label">Placement rate improvement</div>
            </div>
            <div className="roi-impact-card">
              <div className="roi-ic-icon" style={{ background:"#FFF7ED", color:"#B45309" }}><IndianRupee size={20}/></div>
              <div className="roi-ic-num" style={{ color:"#B45309" }}>₹{(salaryImpact/100000).toFixed(1)}L</div>
              <div className="roi-ic-label">Annual extra earnings (students)</div>
            </div>
            <div className="roi-impact-card">
              <div className="roi-ic-icon" style={{ background:"#F5F3FF", color:"#6D28D9" }}><Award size={20}/></div>
              <div className="roi-ic-num" style={{ color:"#6D28D9" }}>{roi}%</div>
              <div className="roi-ic-label">Return on investment</div>
            </div>
          </div>

          <div className="roi-cta-wrap">
            <div className="roi-cta-note">Get a custom proposal with detailed programme costs and projected outcomes for your college.</div>
            <button className="hero2-btn-primary" onClick={()=>open("meeting")}>
              Request Custom Proposal <ArrowRight size={15}/>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
