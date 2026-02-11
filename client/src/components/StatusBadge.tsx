import { Badge } from "@/components/ui/badge";

interface StatusBadgeProps {
  status: "operational" | "needs_refill" | "maintenance";
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const statusConfig = {
    operational: {
      label: "Operational",
      color: "badge-success border",
      dot: "bg-success"
    },
    needs_refill: {
      label: "Needs Refill",
      color: "badge-warning border",
      dot: "bg-warning"
    },
    maintenance: {
      label: "Maintenance Required",
      color: "badge-danger border",
      dot: "bg-destructive"
    }
  };

  const config = statusConfig[status];

  return (
    <Badge className={`${config.color} inline-flex items-center gap-2 transition-all duration-200`} data-testid={`badge-status-${status}`}>
      <span className={`w-2 h-2 rounded-full ${config.dot} animate-pulse-soft`} />
      {config.label}
    </Badge>
  );
}
