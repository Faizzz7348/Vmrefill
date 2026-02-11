import { useLocation } from "wouter";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Truck, ChevronRight } from "lucide-react";
import { useData } from "@/contexts/DataContext";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    }
  }
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 20,
    scale: 0.95,
  },
  show: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 24,
    }
  }
};

export default function Home() {
  const [, setLocation] = useLocation();
  const { routes } = useData();

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-xl font-bold tracking-tight" data-testid="text-page-title">Delivery Routes</h1>
          <p className="text-xs text-muted-foreground mt-1">Select a route to start the refill manifest</p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {routes.map((route) => (
            <motion.div
              key={route.id}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.03,
                transition: { type: "spring", stiffness: 400, damping: 25 }
              }}
              whileTap={{ scale: 0.98 }}
            >
              <Card
                className="hover-elevate cursor-pointer glass-card group h-full"
                onClick={() => setLocation(`/route/${route.id}`)}
                data-testid={`card-route-${route.id}`}
              >
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-primary" />
                      <CardTitle className="text-base">{route.name}</CardTitle>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span>{route.description}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs" data-testid={`badge-machines-${route.id}`}>
                        {route.machineCount} machines
                      </Badge>
                      <Badge className="badge-warning border text-xs">
                        {route.needsRefill} need refill
                      </Badge>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </CardHeader>
            </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
