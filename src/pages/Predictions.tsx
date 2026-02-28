import { useMemo } from "react";
import { useExpenseStore } from "@/lib/expense-store";
import { predictNextMonth, generateInsights } from "@/lib/predictions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/StatCard";
import { Brain, TrendingUp, TrendingDown, Minus, AlertTriangle } from "lucide-react";

export default function Predictions() {
  const { expenses, user } = useExpenseStore();
  const budget = user?.monthlyBudget || 0;
  const prediction = useMemo(() => predictNextMonth(expenses), [expenses]);
  const insights = useMemo(() => generateInsights(expenses, budget), [expenses, budget]);

  if (!prediction) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">ML Predictions</h1>
          <p className="text-muted-foreground">AI-powered expense forecasting</p>
        </div>
        <Card className="shadow-card">
          <CardContent className="py-12 text-center">
            <Brain className="mx-auto mb-4 h-12 w-12 text-muted-foreground/40" />
            <p className="text-muted-foreground">Need at least 2 months of data for predictions. Keep tracking!</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const overBudget = budget > 0 && prediction.predictedTotal > budget;
  const TrendIcon = prediction.trend === "increasing" ? TrendingUp : prediction.trend === "decreasing" ? TrendingDown : Minus;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-foreground">ML Predictions</h1>
        <p className="text-muted-foreground">Linear regression forecast based on your history</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Predicted Next Month" value={`₹${prediction.predictedTotal.toLocaleString()}`} icon={Brain} variant="primary" />
        <StatCard
          title="Spending Trend"
          value={`${prediction.trendPercentage}% ${prediction.trend}`}
          icon={TrendIcon}
          variant={prediction.trend === "increasing" ? "destructive" : "default"}
        />
        {budget > 0 && (
          <StatCard
            title="Budget Status"
            value={overBudget ? "Over Budget" : "Within Budget"}
            icon={AlertTriangle}
            variant={overBudget ? "destructive" : "primary"}
          />
        )}
      </div>

      {insights.length > 0 && (
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="font-display text-lg">Smart Financial Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {insights.map((insight, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 rounded-lg p-3 ${
                  insight.type === "alert"
                    ? "bg-destructive/10"
                    : insight.type === "warning"
                    ? "bg-chart-travel/10"
                    : "bg-primary/10"
                }`}
              >
                <span className="text-lg">{insight.icon}</span>
                <p className="text-sm text-card-foreground">{insight.message}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
