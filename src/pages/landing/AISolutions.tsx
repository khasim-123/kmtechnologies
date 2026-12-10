import { ArrowRight, Bot, BrainCircuit, PhoneCall, MessageCircleMore, Workflow, MessagesSquare, FileText, Send } from "lucide-react";
import { useBooking } from "../../components/BookingModal";
import { SplitWords } from "../../components/fx/SplitWords";

const CAPABILITIES = [
  { icon: Bot, label: "AI chatbots" },
  { icon: BrainCircuit, label: "Knowledge assistants (RAG)" },
  { icon: MessageCircleMore, label: "WhatsApp automation" },
  { icon: MessagesSquare, label: "Support automation" },
  { icon: PhoneCall, label: "AI calling agents" },
  { icon: Workflow, label: "Workflow automation" },
];

export function AISolutions() {
  const { open } = useBooking();
  return (
    <section className="xsec xsec-tint" id="ai-solutions" aria-labelledby="ai-title">
      <div className="xsec-aurora" aria-hidden="true"/>
      <div className="xwrap">
        <div className="xai-top">
          <header className="xhead">
            <span className="xeyebrow" data-reveal>AI solutions</span>
            <SplitWords id="ai-title" className="xtitle" parts={["Practical AI that", { text: "moves work forward.", className: "xgrad-text" }]}/>
            <p className="xlead" data-reveal style={{ "--rd": ".2s" } as React.CSSProperties}>Answer customer questions instantly, find information across your documents, and automate repetitive work — securely, using your own data.</p>
            <ul className="xcaps" data-stagger aria-label="AI capabilities">
              {CAPABILITIES.map(({ icon: Icon, label }) => <li key={label} data-reveal><Icon size={15}/>{label}</li>)}
            </ul>
            <div className="xactions" data-reveal style={{ "--rd": ".3s" } as React.CSSProperties}>
              <button className="xbtn xbtn-primary" data-magnetic onClick={() => open("demo")}>Request an AI Demo<ArrowRight size={16}/></button>
            </div>
          </header>

          <div className="xchat" data-reveal="scale" aria-label="Illustrative example of a knowledge assistant conversation" role="img">
            <div className="xchat-bar"><i/><i/><i/><span>Knowledge Assistant · concept</span></div>
            <div className="xchat-body">
              <div className="xmsg xmsg-user x-seq-1">How many leave days can I carry forward?</div>
              <div className="xmsg xmsg-typing x-seq-2"><span className="xtyping"><i/><i/><i/></span></div>
              <div className="xmsg xmsg-bot x-seq-3">
                You can carry forward up to <b>10 days</b> into the next year. Unused days beyond that lapse on 31 March.
                <div className="xsources"><span><FileText size={11}/>Leave-Policy.pdf · p.4</span><span><FileText size={11}/>HR-FAQ.docx</span></div>
              </div>
              <div className="xflow x-seq-4">
                <span>Question</span><i/><span>Retrieve</span><i/><span>Answer</span><i/><span className="xflow-ok">Logged</span>
              </div>
            </div>
            <div className="xchat-input"><span>Ask about any policy…</span><span className="xchat-send"><Send size={13}/></span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
