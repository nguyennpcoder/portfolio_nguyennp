import { profile } from "@/data/cv";
import { Avatar } from "@/components/ui/Avatar";
import { CardShell } from "./CardShell";

const CORE = ["Java 17", "Spring Boot 3", "React", "Next.js", "Kafka", "Redis"];

export function PortraitCard({ index }: { index: number }) {
  return (
    <CardShell index={index} label="Profile" meta="core stack">
      <div className="flex items-center gap-3.5">
        <Avatar size="lg" priority className="shadow-soft" />
        <div className="min-w-0">
          <p className="truncate font-display text-base font-semibold tracking-[-0.02em] text-foreground">
            {profile.name}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">{profile.role}</p>
          <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--deck-success)]">
            Open to work
          </p>
        </div>
      </div>

      <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
        Core stack
      </p>
      <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Core stack">
        {CORE.map((item) => (
          <li key={item} className="core-chip">
            {item}
          </li>
        ))}
      </ul>
    </CardShell>
  );
}
