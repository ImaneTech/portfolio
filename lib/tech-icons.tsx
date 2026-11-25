import type { ComponentType, SVGProps } from "react";
import {
  SiLaravel,
  SiPostgresql,
  SiPython,
  SiJenkins,
  SiDocker,
  SiArgo,
  SiLatex,
  SiOwasp,
  SiMongodb,
  SiApachespark,
  SiStreamlit,
} from "react-icons/si";
import { Cloud, ShieldCheck, Lock, BrainCircuit, FileSearch, ShieldAlert } from "lucide-react";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

// Brand marks (Simple Icons) where an official monochrome logo exists;
// generic Lucide glyphs for practices/concepts that have no logo.
const TECH_ICONS: Record<string, IconComponent> = {
  Laravel: SiLaravel,
  PostgreSQL: SiPostgresql,
  Python: SiPython,
  Jenkins: SiJenkins,
  Docker: SiDocker,
  "Argo CD": SiArgo,
  "LaTeX/Beamer": SiLatex,
  OWASP: SiOwasp,
  Azure: Cloud,
  PTES: ShieldCheck,
  "LLM security": ShieldAlert,
  "Sécurité LLM": ShieldAlert,
  "Spatie Permission": Lock,
  AI: BrainCircuit,
  IA: BrainCircuit,
  ML: BrainCircuit,
  "Log analysis": FileSearch,
  "Analyse de logs": FileSearch,
  MongoDB: SiMongodb,
  "Apache Spark": SiApachespark,
  Streamlit: SiStreamlit,
};

export function getTechIcon(name: string): IconComponent | null {
  return TECH_ICONS[name] ?? null;
}
