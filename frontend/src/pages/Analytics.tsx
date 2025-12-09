import { MainLayout } from "@/components/layout/MainLayout";
import { PredictionLineChart } from "@/components/dashboard/PredictionLineChart";
import { PredictionPieChart } from "@/components/dashboard/PredictionPieChart";
import { AreaChartSection } from "@/components/dashboard/AreaChartSection";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { motion } from "framer-motion";
import { BarChart3, PieChart, LineChart, Activity } from "lucide-react";

const Analytics = () => {
  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">Analytics</h1>
          <p className="text-muted-foreground">
            Deep dive into your prediction performance and trends
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Model Accuracy"
            value="94.2%"
            change="+2.1% this month"
            changeType="positive"
            icon={BarChart3}
            delay={0}
          />
          <StatsCard
            title="Positive Predictions"
            value="8,741"
            change="68% of total"
            changeType="neutral"
            icon={PieChart}
            delay={0.1}
          />
          <StatsCard
            title="Trend Direction"
            value="Upward"
            change="+15% prediction volume"
            changeType="positive"
            icon={LineChart}
            delay={0.2}
          />
          <StatsCard
            title="Processing Speed"
            value="1.2s"
            change="Average response time"
            changeType="neutral"
            icon={Activity}
            delay={0.3}
          />
        </div>

        {/* Area Chart Full Width */}
        <AreaChartSection />

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PredictionLineChart />
          <PredictionPieChart />
        </div>
      </div>
    </MainLayout>
  );
};

export default Analytics;
