import type { Expense, Prediction, Insight } from "./types";
import { CATEGORY_LABELS } from "./types";

/** Simple linear regression: y = mx + b */
function linearRegression(data: number[]): { slope: number; intercept: number } {
  const n = data.length;
  if (n < 2) return { slope: 0, intercept: data[0] || 0 };
  const xs = data.map((_, i) => i);
  const sumX = xs.reduce((a, b) => a + b, 0);
  const sumY = data.reduce((a, b) => a + b, 0);
  const sumXY = xs.reduce((a, x, i) => a + x * data[i], 0);
  const sumX2 = xs.reduce((a, x) => a + x * x, 0);
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;
  return { slope, intercept };
}

export function getMonthlyTotals(expenses: Expense[]): { month: string; total: number }[] {
  const map = new Map<string, number>();
  expenses.forEach((e) => {
    const key = e.date.slice(0, 7); // YYYY-MM
    map.set(key, (map.get(key) || 0) + e.amount);
  });
  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, total]) => ({ month, total }));
}

export function predictNextMonth(expenses: Expense[]): Prediction | null {
  const totals = getMonthlyTotals(expenses);
  if (totals.length < 2) return null;
  const values = totals.map((t) => t.total);
  const { slope, intercept } = linearRegression(values);
  const predicted = Math.max(0, slope * values.length + intercept);
  const lastVal = values[values.length - 1];
  const trendPct = lastVal > 0 ? ((predicted - lastVal) / lastVal) * 100 : 0;
  return {
    predictedTotal: Math.round(predicted),
    trend: trendPct > 2 ? "increasing" : trendPct < -2 ? "decreasing" : "stable",
    trendPercentage: Math.round(Math.abs(trendPct)),
    overBudget: false, // caller sets this
  };
}

export function generateInsights(expenses: Expense[], budget: number): Insight[] {
  const insights: Insight[] = [];
  const now = new Date();
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const monthExpenses = expenses.filter((e) => e.date.startsWith(thisMonth));
  const total = monthExpenses.reduce((s, e) => s + e.amount, 0);

  if (budget > 0 && total > budget) {
    insights.push({ type: "alert", message: `You've exceeded your budget by ₹${(total - budget).toLocaleString()}!`, icon: "🚨" });
  } else if (budget > 0 && total > budget * 0.8) {
    insights.push({ type: "warning", message: `You've used ${Math.round((total / budget) * 100)}% of your monthly budget.`, icon: "⚠️" });
  }

  // Find top category
  const catTotals = new Map<string, number>();
  monthExpenses.forEach((e) => catTotals.set(e.category, (catTotals.get(e.category) || 0) + e.amount));
  const sorted = Array.from(catTotals.entries()).sort((a, b) => b[1] - a[1]);
  if (sorted.length > 0 && total > 0) {
    const [topCat, topAmt] = sorted[0];
    const pct = Math.round((topAmt / total) * 100);
    if (pct > 30) {
      const label = CATEGORY_LABELS[topCat as keyof typeof CATEGORY_LABELS] || topCat;
      insights.push({
        type: "tip",
        message: `You spent ${pct}% on ${label}. Reducing it by 10% could save ₹${Math.round(topAmt * 0.1).toLocaleString()}.`,
        icon: "💡",
      });
    }
  }

  if (budget > 0 && total < budget * 0.5) {
    insights.push({ type: "tip", message: "Great job! You're well within budget. Consider investing the surplus.", icon: "💰" });
  }

  const prediction = predictNextMonth(expenses);
  if (prediction && prediction.trend === "increasing") {
    insights.push({ type: "warning", message: `Spending trend is increasing by ~${prediction.trendPercentage}%. Review your expenses.`, icon: "📈" });
  }

  return insights;
}
