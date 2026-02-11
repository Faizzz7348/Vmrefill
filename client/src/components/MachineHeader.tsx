import { MapPin, Calendar } from "lucide-react";
import StatusBadge from "./StatusBadge";
import { format } from "date-fns";
import { motion } from "framer-motion";

interface MachineHeaderProps {
  machineId: string;
  location: string;
  status: "operational" | "needs_refill" | "maintenance";
  lastRefill?: Date;
  nextRefill?: Date;
}

export default function MachineHeader({
  machineId,
  location,
  status,
  lastRefill,
  nextRefill
}: MachineHeaderProps) {
  return (
    <motion.div 
      className="space-y-4" 
      data-testid="machine-header"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="flex flex-wrap items-center gap-3">
        <motion.h1 
          className="text-3xl font-semibold font-mono" 
          data-testid="text-machine-id"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          {machineId}
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          <StatusBadge status={status} />
        </motion.div>
      </div>
      
      <motion.div 
        className="flex flex-wrap gap-6 text-sm text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <div className="flex items-center gap-2" data-testid="text-location">
          <MapPin className="w-4 h-4" />
          <span>{location}</span>
        </div>
        
        {lastRefill && (
          <div className="flex items-center gap-2" data-testid="text-last-refill">
            <Calendar className="w-4 h-4" />
            <span>Last refill: {format(lastRefill, "MMM d, yyyy")}</span>
          </div>
        )}
        
        {nextRefill && (
          <div className="flex items-center gap-2" data-testid="text-next-refill">
            <Calendar className="w-4 h-4" />
            <span>Next refill: {format(nextRefill, "MMM d, yyyy")}</span>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
