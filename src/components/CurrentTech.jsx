import LogoLoop from "./LogoLoop";
import {
  SiPython,
  SiReact,
  SiCplusplus,
  SiMysql,
  SiStreamlit,
  SiPytorch,
  SiGithub,
} from "react-icons/si";

import {
  Brain,
  Database,
  BarChart3,
} from "lucide-react";
const techLogos = [
  { node: <SiPython />, title: "Python" },
  { node: <SiReact />, title: "React" },
  { node: <SiCplusplus />, title: "C++" },
  { node: <SiMysql />, title: "SQL" },
  { node: <BarChart3 />, title: "Power BI" },
  { node: <SiStreamlit />, title: "Streamlit" },
  { node: <Brain />, title: "LangChain" },
  { node: <Database />, title: "RAG" },
  { node: <SiPytorch />, title: "Machine Learning" },
  { node: <SiGithub />, title: "GitHub" },
];

export default function CurrentTech() {
  return (
    <section className="section">
      <h2 className="section-title">
        Currently Working With
      </h2>

      <p className="section-subtitle">
        Technologies I use for AI, Machine Learning and Data Analytics.
      </p>

      <LogoLoop
      logos={techLogos}
      speed={40}
      direction="left"
      logoHeight={48}
      gap={48}
      scaleOnHover
      pauseOnHover
      />
    </section>
  );
}