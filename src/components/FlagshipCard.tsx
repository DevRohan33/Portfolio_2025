import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { FlagshipProject } from "@/content/site";
import { imageSize } from "@/content/imageSizes";

const statusStyle: Record<FlagshipProject["status"], string> = {
  LIVE: "text-accent",
  SHIPPED: "text-accent",
  "OPEN SOURCE": "text-accent",
  PAUSED: "text-text-muted",
  BUILDING: "text-text-subtle",
};

const hasDot = (status: FlagshipProject["status"]) =>
  status === "LIVE" || status === "SHIPPED" || status === "OPEN SOURCE";

export default function FlagshipCard({ project }: { project: FlagshipProject }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group relative flex flex-col h-full min-h-[420px] rounded-card border border-hairline bg-surface p-8 transition-all duration-150 hover:border-white/20 hover:-translate-y-0.5"
    >
      <div className="flex items-start justify-between">
        <span className="label-eyebrow">{project.category.toUpperCase()}</span>
        <span className={`font-mono text-[11px] uppercase tracking-[0.06em] flex items-center gap-1.5 ${statusStyle[project.status]}`}>
          {hasDot(project.status) && <span className="w-1.5 h-1.5 rounded-full bg-accent" />}
          {project.status}
        </span>
      </div>

      {/* The whole image at its own shape - never cropped to fit the card. */}
      <div className="my-6 rounded-control bg-surface-raised border border-hairline overflow-hidden">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} preview`}
            {...imageSize(project.image)}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="block w-full h-auto opacity-85 group-hover:opacity-100 transition-opacity duration-300"
          />
        ) : (
          <div className="aspect-[16/10] flex items-center justify-center">
            <span className="font-mono text-[11px] uppercase text-text-subtle">Preview coming soon</span>
          </div>
        )}
      </div>

      <div className="mt-auto">
        <div className="flex items-end justify-between gap-4">
          <h3 className="font-serif text-[26px] md:text-[32px] font-medium tracking-[-0.015em] leading-tight">{project.name}</h3>
          <span className="w-10 h-10 rounded-full border border-hairline flex items-center justify-center shrink-0 transition-all group-hover:bg-accent group-hover:text-ink group-hover:border-accent">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <p className="mt-2 font-serif text-[17px] leading-relaxed text-text-muted max-w-[46ch]">{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="tech-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
