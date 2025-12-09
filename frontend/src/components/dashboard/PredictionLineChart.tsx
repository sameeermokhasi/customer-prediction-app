import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { name: "Jan", purchases: 65, predictions: 70 },
  { name: "Feb", purchases: 59, predictions: 62 },
  { name: "Mar", purchases: 80, predictions: 78 },
  { name: "Apr", purchases: 81, predictions: 85 },
  { name: "May", purchases: 56, predictions: 60 },
  { name: "Jun", purchases: 55, predictions: 52 },
  { name: "Jul", purchases: 72, predictions: 75 },
  { name: "Aug", purchases: 88, predictions: 90 },
  { name: "Sep", purchases: 92, predictions: 88 },
  { name: "Oct", purchases: 78, predictions: 82 },
  { name: "Nov", purchases: 95, predictions: 92 },
  { name: "Dec", purchases: 110, predictions: 105 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 rounded-lg border border-border/50">
        <p className="text-sm font-medium text-foreground mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function PredictionLineChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="chart-container"
    >
      <h3 className="text-lg font-semibold text-foreground mb-6">Prediction Accuracy Over Time</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
          <XAxis 
            dataKey="name" 
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Line
            type="monotone"
            dataKey="purchases"
            name="Actual Purchases"
            stroke="hsl(var(--chart-1))"
            strokeWidth={3}
            dot={{ fill: "hsl(var(--chart-1))", strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, strokeWidth: 2 }}
          />
          <Line
            type="monotone"
            dataKey="predictions"
            name="Predictions"
            stroke="hsl(var(--chart-2))"
            strokeWidth={3}
            strokeDasharray="5 5"
            dot={{ fill: "hsl(var(--chart-2))", strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
