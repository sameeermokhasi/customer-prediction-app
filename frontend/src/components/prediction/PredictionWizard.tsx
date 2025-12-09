import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Loader2,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { api } from "@/services/api";

interface FormData {
  pageValues: string;
  productPageDuration: string;
  visitorType: string;
  month: string;
}

interface PredictionResult {
  prediction: "will_purchase" | "wont_purchase";
  confidence: number;
}

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const visitorTypes = ["New Visitor", "Returning Visitor"];

export function PredictionWizard() {
  const [formData, setFormData] = useState<FormData>({
    pageValues: "0.0",
    productPageDuration: "0.0",
    visitorType: "Returning Visitor",
    month: "May",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (result) setResult(null);
  };

  const isFormValid = formData.pageValues !== "" && formData.productPageDuration !== "" && formData.visitorType !== "" && formData.month !== "";

  const handlePredict = async () => {
    if (!isFormValid) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);

    try {
      // Map months to match legacy backend expectations exactly
      const monthMap: Record<string, string> = {
        "January": "Jan", "February": "Feb", "March": "Mar", "April": "Apr", "May": "May",
        "June": "June", "July": "Jul", "August": "Aug", "September": "Sep", "October": "Oct",
        "November": "Nov", "December": "Dec"
      };

      const response = await api.predict({
        pageValues: formData.pageValues,
        productDuration: formData.productPageDuration,
        visitorType: formData.visitorType.replace(" ", "_"),
        month: monthMap[formData.month] || formData.month.substring(0, 3),
      });

      // Backend returns string like "92.50%"
      const confidenceValue = parseFloat(response.probability);
      // already a percentage number (92.5), so don't multiply by 100

      const newResult: PredictionResult = {
        prediction: response.prediction ? "will_purchase" : "wont_purchase",
        confidence: confidenceValue,
      };

      setResult(newResult);
      toast.success("Prediction complete!", {
        description: `Customer ${newResult.prediction === "will_purchase" ? "will likely" : "won't likely"} make a purchase.`,
      });

      // Optionally trigger a refresh of history if needed
      // window.dispatchEvent(new Event('prediction-added'));

    } catch (error) {
      console.error(error);
      toast.error("Failed to get prediction");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl p-8"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">New Customer Prediction</h2>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-6 mb-8">
          {/* Page Values */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Label htmlFor="pageValues" className="text-base font-semibold text-primary mb-2 block">
              Page Values
            </Label>
            <Input
              id="pageValues"
              type="number"
              step="0.1"
              placeholder="0.0"
              value={formData.pageValues}
              onChange={(e) => handleInputChange("pageValues", e.target.value)}
              className="h-12"
            />
            <p className="text-sm text-muted-foreground mt-1.5">
              Average value of pages visited by the user.
            </p>
          </motion.div>

          {/* Product Page Duration */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Label htmlFor="productPageDuration" className="text-base font-semibold text-foreground mb-2 block">
              Product Page Duration (seconds)
            </Label>
            <Input
              id="productPageDuration"
              type="number"
              step="0.1"
              placeholder="0.0"
              value={formData.productPageDuration}
              onChange={(e) => handleInputChange("productPageDuration", e.target.value)}
              className="h-12"
            />
          </motion.div>

          {/* Visitor Type */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Label htmlFor="visitorType" className="text-base font-semibold text-primary mb-2 block">
              Visitor Type
            </Label>
            <Select
              value={formData.visitorType}
              onValueChange={(value) => handleInputChange("visitorType", value)}
            >
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Select visitor type" />
              </SelectTrigger>
              <SelectContent>
                {visitorTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </motion.div>

          {/* Month */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Label htmlFor="month" className="text-base font-semibold text-primary mb-2 block">
              Month
            </Label>
            <Select
              value={formData.month}
              onValueChange={(value) => handleInputChange("month", value)}
            >
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Select month" />
              </SelectTrigger>
              <SelectContent>
                {months.map((month) => (
                  <SelectItem key={month} value={month}>
                    {month}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </motion.div>
        </div>

        {/* Submit Button */}
        <Button
          onClick={handlePredict}
          disabled={!isFormValid || isLoading}
          size="xl"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-14 text-lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Predicting...
            </>
          ) : (
            "Predict Purchase"
          )}
        </Button>

        {/* Result Display */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={cn(
                "mt-8 p-6 rounded-xl border-2",
                result.prediction === "will_purchase"
                  ? "bg-success/10 border-success/30"
                  : "bg-warning/10 border-warning/30"
              )}
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-14 h-14 rounded-xl flex items-center justify-center",
                  result.prediction === "will_purchase" ? "bg-success/20" : "bg-warning/20"
                )}>
                  <CheckCircle2 className={cn(
                    "w-7 h-7",
                    result.prediction === "will_purchase" ? "text-success" : "text-warning"
                  )} />
                </div>
                <div className="flex-1">
                  <p className="text-lg font-semibold text-foreground">
                    {result.prediction === "will_purchase"
                      ? "Customer Will Likely Purchase"
                      : "Customer Unlikely to Purchase"}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Based on the provided customer data
                  </p>
                </div>
              </div>

              {/* Confidence Score */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">Confidence Score</span>
                  <span className={cn(
                    "text-lg font-bold",
                    result.confidence >= 80 ? "text-success" : result.confidence >= 60 ? "text-warning" : "text-destructive"
                  )}>
                    {result.confidence}%
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${result.confidence}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={cn(
                      "h-full rounded-full",
                      result.confidence >= 80 ? "bg-success" : result.confidence >= 60 ? "bg-warning" : "bg-destructive"
                    )}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}