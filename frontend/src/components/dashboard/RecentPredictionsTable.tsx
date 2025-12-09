import { motion } from "framer-motion";
import { Search, ChevronUp, ChevronDown, ExternalLink } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Prediction {
  id: string;
  customerId: string;
  customerName: string;
  result: "will_purchase" | "wont_purchase";
  confidence: number;
  date: string;
}

const mockData: Prediction[] = [
  { id: "1", customerId: "C001", customerName: "John Doe", result: "will_purchase", confidence: 92, date: "2024-01-15" },
  { id: "2", customerId: "C002", customerName: "Jane Smith", result: "wont_purchase", confidence: 78, date: "2024-01-15" },
  { id: "3", customerId: "C003", customerName: "Bob Johnson", result: "will_purchase", confidence: 85, date: "2024-01-14" },
  { id: "4", customerId: "C004", customerName: "Alice Brown", result: "will_purchase", confidence: 88, date: "2024-01-14" },
  { id: "5", customerId: "C005", customerName: "Charlie Wilson", result: "wont_purchase", confidence: 65, date: "2024-01-13" },
  { id: "6", customerId: "C006", customerName: "Diana Miller", result: "will_purchase", confidence: 95, date: "2024-01-13" },
  { id: "7", customerId: "C007", customerName: "Edward Davis", result: "wont_purchase", confidence: 72, date: "2024-01-12" },
  { id: "8", customerId: "C008", customerName: "Fiona Garcia", result: "will_purchase", confidence: 89, date: "2024-01-12" },
];

type SortField = "customerName" | "confidence" | "date";
type SortOrder = "asc" | "desc";

export function RecentPredictionsTable({ data = [] }: { data?: any[] }) {
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  // Map incoming data to table format if needed, or assume data matches
  const formattedData = data.map((item, index) => ({
    id: item.id || index.toString(),
    customerId: "Visitor " + (index + 1), // Mock ID
    customerName: item.visitor_type || "Unknown",
    result: item.prediction ? "will_purchase" : "wont_purchase",
    confidence: parseFloat(item.probability), // format to number (backend returns "XX.XX%")
    date: item.created_at || new Date().toISOString().split('T')[0]
  }));

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("desc");
    }
  };

  const filteredData = formattedData
    .filter(item =>
      item.customerName.toLowerCase().includes(search.toLowerCase()) ||
      item.customerId.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const modifier = sortOrder === "asc" ? 1 : -1;
      if (sortField === "confidence") {
        return (a.confidence - b.confidence) * modifier;
      }
      return a[sortField].localeCompare(b[sortField]) * modifier;
    });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortOrder === "asc" ?
      <ChevronUp className="w-4 h-4" /> :
      <ChevronDown className="w-4 h-4" />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="chart-container"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Recent Predictions</h3>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search customers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-9 text-sm"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">ID</th>
              <th
                className="text-left py-3 px-4 text-sm font-medium text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort("customerName")}
              >
                <div className="flex items-center gap-1">
                  Customer
                  <SortIcon field="customerName" />
                </div>
              </th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Result</th>
              <th
                className="text-left py-3 px-4 text-sm font-medium text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort("confidence")}
              >
                <div className="flex items-center gap-1">
                  Confidence
                  <SortIcon field="confidence" />
                </div>
              </th>
              <th
                className="text-left py-3 px-4 text-sm font-medium text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort("date")}
              >
                <div className="flex items-center gap-1">
                  Date
                  <SortIcon field="date" />
                </div>
              </th>
              <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, index) => (
              <motion.tr
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="data-table-row border-b border-border/50"
              >
                <td className="py-3 px-4 text-sm text-muted-foreground font-mono">{item.customerId}</td>
                <td className="py-3 px-4 text-sm font-medium text-foreground">{item.customerName}</td>
                <td className="py-3 px-4">
                  <Badge variant={item.result === "will_purchase" ? "default" : "secondary"} className={cn(
                    "text-xs",
                    item.result === "will_purchase"
                      ? "bg-success/20 text-success border-success/30"
                      : "bg-warning/20 text-warning border-warning/30"
                  )}>
                    {item.result === "will_purchase" ? "Will Purchase" : "Won't Purchase"}
                  </Badge>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          item.confidence >= 80 ? "bg-success" : item.confidence >= 60 ? "bg-warning" : "bg-destructive"
                        )}
                        style={{ width: `${item.confidence}%` }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground">{item.confidence}%</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-sm text-muted-foreground">{item.date}</td>
                <td className="py-3 px-4 text-right">
                  <Button variant="ghost" size="sm">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
