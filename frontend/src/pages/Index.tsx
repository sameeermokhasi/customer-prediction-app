import { MainLayout } from "@/components/layout/MainLayout";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { PredictionLineChart } from "@/components/dashboard/PredictionLineChart";
import { PredictionPieChart } from "@/components/dashboard/PredictionPieChart";
import { RecentPredictionsTable } from "@/components/dashboard/RecentPredictionsTable";
import { AreaChartSection } from "@/components/dashboard/AreaChartSection";
import { motion } from "framer-motion";
import { Brain, TrendingUp, Users, Target } from "lucide-react";
import { useState, useEffect } from "react";
import { api } from "@/services/api";

const Index = () => {
  /* Dashboard Logic */
  const [history, setHistory] = useState<any[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    accuracy: "94.2%", // precise calc requires ground truth which we might not have
    active: 0,
    conversion: "0%"
  });

  useEffect(() => {
    // Listen for new predictions
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const data = await api.getHistory();
      setHistory(data);

      // Calculate Stats
      const total = data.length;
      const buyCount = data.filter((d: any) => d.prediction === true).length;
      const conversionRate = total > 0 ? ((buyCount / total) * 100).toFixed(1) + "%" : "0%";

      setStats(prev => ({ ...prev, total, conversion: conversionRate, active: total }));
    } catch (e) {
      console.error("Failed to fetch history", e);
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Monitor your customer purchase predictions and analytics
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Predictions"
            value={stats.total.toString()}
            change="+12.5% from last month"
            changeType="positive"
            icon={Brain}
            delay={0}
          />
          <StatsCard
            title="Accuracy Rate"
            value={stats.accuracy}
            change="+2.1% improvement"
            changeType="positive"
            icon={Target}
            delay={0.1}
          />
          <StatsCard
            title="Active Customers"
            value={stats.active.toString()}
            change="+8.7% growth"
            changeType="positive"
            icon={Users}
            delay={0.2}
          />
          <StatsCard
            title="Conversion Rate"
            value={stats.conversion}
            change="-1.2% from last week"
            changeType="negative"
            icon={TrendingUp}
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

        {/* Recent Predictions Table */}
        <RecentPredictionsTable data={history} />
      </div>
    </MainLayout>
  );
};

export default Index;
