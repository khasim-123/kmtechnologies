import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigation } from "../../context/Navigation";

interface Props { title: string; sub: string; children: ReactNode; back?: string; }

export function ToolPage({ title, sub, children, back = "home" }: Props) {
  const { navigate } = useNavigation();
  return (
    <div className="tool-page-root">
      <div className="pg-breadcrumb">
        <button className="pg-back-btn" onClick={() => navigate(back as any)}>
          <ArrowLeft size={16}/> Back
        </button>
        <span className="pg-crumb-sep">/</span>
        <span className="pg-crumb-current">{title}</span>
      </div>
      <div className="tool-page-header">
        <div className="tool-page-header-inner">
          <h1 className="tool-page-title">{title}</h1>
          <p className="tool-page-sub">{sub}</p>
        </div>
      </div>
      <div className="tool-page-body">{children}</div>
    </div>
  );
}
