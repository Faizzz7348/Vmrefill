import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, TrendingUp, AlertTriangle } from "lucide-react";
import type { Product } from "@shared/schema";
import { motion } from "framer-motion";

interface MachineStatsProps {
  products: Product[];
}

const statVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: index * 0.1,
      duration: 0.4,
      type: "spring",
      stiffness: 300,
      damping: 24
    }
  })
};

export default function MachineStats({ products }: MachineStatsProps) {
  const totalCapacity = products.reduce((sum, p) => sum + p.capacity, 0);
  const totalStock = products.reduce((sum, p) => sum + p.currentStock, 0);
  const stockPercentage = Math.round((totalStock / totalCapacity) * 100);
  const lowStockItems = products.filter(p => (p.currentStock / p.capacity) < 0.3).length;

  const stats = [
    {
      title: "Total Stock",
      value: `${totalStock} / ${totalCapacity}`,
      icon: Package,
      description: "Items in machine",
      testId: "total-stock"
    },
    {
      title: "Capacity Used",
      value: `${stockPercentage}%`,
      icon: TrendingUp,
      description: "Overall fill level",
      testId: "capacity-used"
    },
    {
      title: "Low Stock Items",
      value: lowStockItems,
      icon: AlertTriangle,
      description: "Needs attention",
      testId: "low-stock-items"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.title}
            custom={index}
            variants={statVariants}
            initial="hidden"
            animate="show"
            whileHover={{ 
              scale: 1.05,
              transition: { type: "spring", stiffness: 400, damping: 25 }
            }}
          >
            <Card className="glass-card h-full" data-testid={`card-stat-${stat.testId}`}>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <Icon className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold" data-testid={`text-${stat.testId}`}>
                {stat.value}
              </div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
