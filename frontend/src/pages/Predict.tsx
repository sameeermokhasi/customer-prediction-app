import { MainLayout } from "@/components/layout/MainLayout";
import { PredictionWizard } from "@/components/prediction/PredictionWizard";
import { motion } from "framer-motion";

const Predict = () => {
  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">Customer Purchase Prediction</h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Enter visitor data to predict purchase likelihood
          </p>
        </motion.div>

        {/* Prediction Wizard */}
        <PredictionWizard />
      </div>
    </MainLayout>
  );
};

export default Predict;
