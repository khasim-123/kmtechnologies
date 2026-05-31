import { TrendingUp, Users, GraduationCap, Building2, Briefcase, Calendar, Award } from "lucide-react";

const MONTHLY = [
  { month:"Jan", leads:14, demos:8,  won:3  },
  { month:"Feb", leads:18, demos:11, won:5  },
  { month:"Mar", leads:22, demos:13, won:6  },
  { month:"Apr", leads:31, demos:19, won:9  },
  { month:"May", leads:28, demos:17, won:8  },
  { month:"Jun", leads:35, demos:22, won:11 },
];

const max = Math.max(...MONTHLY.map(m=>m.leads));

export function CRMAnalytics() {
  const totalLeads  = MONTHLY.reduce((s,m)=>s+m.leads,0);
  const totalDemos  = MONTHLY.reduce((s,m)=>s+m.demos,0);
  const totalWon    = MONTHLY.reduce((s,m)=>s+m.won,0);
  const convRate    = Math.round(totalWon/totalLeads*100);

  return (
    <div className="crm-page">
      <div className="crm-header">
        <div>
          <h1 className="sp-page-title">Analytics Dashboard</h1>
          <p className="sp-page-sub">Performance overview · Last 6 months</p>
        </div>
      </div>

      {/* KPI grid */}
      <div className="ana-kpi-grid">
        {[
          { icon:<Users size={20}/>,       color:"#4F46E5", bg:"#EEF2FF", label:"Total Leads",      value: totalLeads, sub:"All time" },
          { icon:<Calendar size={20}/>,    color:"#0EA5E9", bg:"#F0F9FF", label:"Demos Booked",    value: totalDemos, sub:"This month" },
          { icon:<Award size={20}/>,       color:"#059669", bg:"#F0FDF4", label:"Conversions",     value: totalWon,   sub:"Won deals" },
          { icon:<TrendingUp size={20}/>,  color:"#F97316", bg:"#FFF7ED", label:"Conversion Rate", value:`${convRate}%`, sub:"Leads to won" },
          { icon:<GraduationCap size={20}/>,color:"#6D28D9",bg:"#F5F3FF", label:"Student Leads",  value:12, sub:"Active" },
          { icon:<Building2 size={20}/>,   color:"#B45309", bg:"#FFF7ED", label:"College Leads",  value:4,  sub:"Active" },
          { icon:<Briefcase size={20}/>,   color:"#EF4444", bg:"#FEF2F2", label:"Client Leads",   value:7,  sub:"Active" },
          { icon:<Award size={20}/>,       color:"#059669", bg:"#F0FDF4", label:"Revenue (est.)", value:"₹8.5L", sub:"This quarter" },
        ].map(k => (
          <div key={k.label} className="ana-kpi-card">
            <div className="ana-kpi-icon" style={{ background:k.bg, color:k.color }}>{k.icon}</div>
            <div className="ana-kpi-val">{k.value}</div>
            <div className="ana-kpi-label">{k.label}</div>
            <div className="ana-kpi-sub">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <div className="ana-chart-card">
        <div className="ana-chart-title">Leads, Demos & Conversions — Monthly</div>
        <div className="ana-chart">
          {MONTHLY.map(m => (
            <div key={m.month} className="ana-bar-group">
              <div className="ana-bars">
                <div className="ana-bar ana-bar-leads"   style={{ height:`${(m.leads/max)*160}px`   }} title={`${m.leads} leads`}/>
                <div className="ana-bar ana-bar-demos"   style={{ height:`${(m.demos/max)*160}px`   }} title={`${m.demos} demos`}/>
                <div className="ana-bar ana-bar-won"     style={{ height:`${(m.won/max)*160}px`     }} title={`${m.won} won`}/>
              </div>
              <div className="ana-bar-label">{m.month}</div>
            </div>
          ))}
        </div>
        <div className="ana-legend">
          {[["#4F46E5","Leads"],["#0EA5E9","Demos"],["#059669","Won"]].map(([c,l])=>(
            <div key={l} className="ana-leg-item"><div style={{ width:10, height:10, borderRadius:2, background:c }}/>{l}</div>
          ))}
        </div>
      </div>

      {/* Funnel */}
      <div className="ana-funnel-card">
        <div className="ana-chart-title">Conversion Funnel</div>
        <div className="ana-funnel">
          {[
            ["New Leads", totalLeads, "#4F46E5"],
            ["Contacted", Math.round(totalLeads*.75), "#0EA5E9"],
            ["Demo Scheduled", totalDemos, "#7C3AED"],
            ["Demo Done", Math.round(totalDemos*.85), "#F97316"],
            ["Proposal Sent", Math.round(totalWon*1.5), "#1A3C6E"],
            ["Won", totalWon, "#059669"],
          ].map(([label, val, color]) => (
            <div key={String(label)} className="ana-funnel-row">
              <div className="ana-funnel-label">{label}</div>
              <div className="ana-funnel-bar-wrap">
                <div className="ana-funnel-fill" style={{ width:`${(Number(val)/totalLeads)*100}%`, background:String(color) }}/>
              </div>
              <div className="ana-funnel-val" style={{ color:String(color) }}>{val}</div>
              <div className="ana-funnel-pct">{Math.round(Number(val)/totalLeads*100)}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
