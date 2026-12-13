import { CardShell } from "./CardShell";

const GATEWAYS = ["VNPay", "MoMo", "ZaloPay", "SePay"];

export function PaymentsCard({ index }: { index: number }) {
  return (
    <CardShell index={index} label="Payments" meta="gateways" footer="HMAC · webhook verification">
      <div className="gateway-grid" aria-label="Integrated payment gateways">
        {GATEWAYS.map((gateway) => (
          <span className="gateway" key={gateway}>
            {gateway}
          </span>
        ))}
      </div>
      <div className="mt-3.5 flex items-center justify-between gap-3">
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
          order #0431
        </span>
        <span className="paid-pill">
          <span className="paid-dot" aria-hidden="true" />
          Paid
          <span aria-hidden="true">✓</span>
        </span>
      </div>
    </CardShell>
  );
}
