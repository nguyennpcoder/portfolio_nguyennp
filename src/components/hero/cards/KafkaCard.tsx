import { CardShell } from "./CardShell";

export function KafkaCard({ index }: { index: number }) {
  return (
    <CardShell index={index} label="Kafka" meta="events" footer="3 consumers · at-least-once">
      <div aria-hidden="true">
        <div className="flex items-center justify-between gap-3 font-mono text-[10px]">
          <span className="text-muted-foreground">topic</span>
          <span className="text-foreground/85">bookings.v1</span>
        </div>

        <div className="kafka-track">
          <span className="kafka-bar" />
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-3">
          <span className="kafka-event">booking.created</span>
          <span className="kafka-state">delivered</span>
        </div>

        <div className="mt-3 flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-[var(--deck-success)]" />
          <span className="size-1.5 rounded-full bg-[var(--color-primary-text)]/70" />
          <span className="size-1.5 rounded-full bg-white/25" />
          <span className="ml-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
            partition 2
          </span>
        </div>
      </div>
      <p className="sr-only">
        A booking.created event is published to the bookings.v1 topic and
        consumed by three services.
      </p>
    </CardShell>
  );
}
