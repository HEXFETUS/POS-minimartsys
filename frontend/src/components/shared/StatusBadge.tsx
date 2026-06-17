import { Badge } from "@/components/ui/Badge";

type Tone = "neutral" | "brand" | "success" | "warning" | "danger" | "info";

const statusTone: Record<string, Tone> = {
  // PO / order
  pending: "warning",
  approved: "info",
  shipped: "brand",
  received: "success",
  completed: "success",
  cancelled: "danger",
  rejected: "danger",
  // generic
  active: "success",
  inactive: "neutral",
  disabled: "neutral",
  paid: "success",
  // stock
  "in-stock": "success",
  "low-stock": "warning",
  "out-of-stock": "danger",
};

const statusLabel: Record<string, string> = {
  "in-stock": "In Stock",
  "low-stock": "Low Stock",
  "out-of-stock": "Out of Stock",
};

export default function StatusBadge({ status }: { status: string }) {
  const key = status.toLowerCase();
  const tone = statusTone[key] ?? "neutral";
  const label =
    statusLabel[key] ?? status.charAt(0).toUpperCase() + status.slice(1);
  return (
    <Badge tone={tone}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {label}
    </Badge>
  );
}
