"use client";

import { ScrollReveal } from "./ui/ScrollReveal";

const proofItems = [
  { metric: "6.7k", label: "Indexed Knowledge Records" },
  { metric: "Real-time", label: "ERP Inventory Sync" },
  { metric: "Auto", label: "Order & Support Triage" },
  { metric: "99.9%", label: "Production Uptime" },
  { metric: "< 200ms", label: "API Response Time" },
];

export function ProofOfCraft() {
  return (
    <ScrollReveal className="mt-14">
      <p className="eyebrow mb-6">Proof of Craft</p>
      <dl className="grid grid-cols-2 lg:grid-cols-[1fr_1.5fr_1fr_1.1fr_1.3fr] gap-x-6 gap-y-10 border-t pt-8">
        {proofItems.map((item) => (
          <div key={item.label} className="flex flex-col-reverse gap-2 last:col-span-2 lg:last:col-span-1">
            <dt className="text-muted-foreground">{item.label}</dt>
            <dd className="giant-stat">{item.metric}</dd>
          </div>
        ))}
      </dl>
    </ScrollReveal>
  );
}
