import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StockLevelBar from "./StockLevelBar";
import type { Product } from "@shared/schema";
import { motion } from "framer-motion";

interface InventoryTableProps {
  products: Product[];
}

const tableRowVariants = {
  hidden: { opacity: 0, x: -20 },
  show: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: index * 0.05,
      duration: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  })
};

export default function InventoryTable({ products }: InventoryTableProps) {
  return (
    <Card className="glass-card animate-fade-in-scale" data-testid="card-inventory">
      <CardHeader>
        <CardTitle>Current Inventory</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead className="text-center">Current</TableHead>
              <TableHead className="text-center">Capacity</TableHead>
              <TableHead>Stock Level</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product, index) => (
              <motion.tr 
                key={product.id} 
                data-testid={`row-product-${product.id}`}
                custom={index}
                variants={tableRowVariants}
                initial="hidden"
                animate="show"
                whileHover={{ backgroundColor: "var(--elevate-1)", transition: { duration: 0.2 } }}
                className="border-b transition-colors"
              >
                <TableCell className="font-medium" data-testid={`text-product-name-${product.id}`}>
                  {product.name}
                </TableCell>
                <TableCell className="text-center font-mono" data-testid={`text-current-stock-${product.id}`}>
                  {product.currentStock}
                </TableCell>
                <TableCell className="text-center font-mono" data-testid={`text-capacity-${product.id}`}>
                  {product.capacity}
                </TableCell>
                <TableCell>
                  <StockLevelBar current={product.currentStock} capacity={product.capacity} />
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
