import { MainLayout } from "@/components/layout/MainLayout";
import { RecentPredictionsTable } from "@/components/dashboard/RecentPredictionsTable";
import { motion } from "framer-motion";

const History = () => {
  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">Prediction History</h1>
          <p className="text-muted-foreground">
            View and analyze all past customer purchase predictions
          </p>
        </motion.div>

        {/* Predictions Table */}
        <RecentPredictionsTable />
      </div>
    </MainLayout>
  );
};

export default History;
