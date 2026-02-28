import { useMemo, useState } from "react";
import { useExpenseStore } from "@/lib/expense-store";
import { generateInsights } from "@/lib/predictions";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CATEGORY_LABELS, type Expense } from "@/lib/types";
import { Wallet, TrendingDown, TrendingUp, PiggyBank, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

export default function Dashboard() {
  const { user, expenses, setBudget, removeExpense } = useExpenseStore();
  const [budgetInput, setBudgetInput] = useState("");

  const now = new Date();
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const monthExpenses = useMemo(() => expenses.filter((e) => e.date.startsWith(thisMonth)), [expenses, thisMonth]);
  const totalSpent = monthExpenses.reduce((s, e) => s + e.amount, 0);
  const budget = user?.monthlyBudget || 0;
  const remaining = budget - totalSpent;
  const insights = useMemo(() => generateInsights(expenses, budget), [expenses, budget]);

  const handleSetBudget = () => {
    const val = parseFloat(budgetInput);
    if (val > 0) {
      setBudget(val);
      setBudgetInput("");
      toast.success("Budget updated!");
    }
  };

  const recentExpenses = useMemo(
    () => [...expenses].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5),
    [expenses]
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {user?.name || "User"}</p>
      </div>

      {budget === 0 && (
        <Card className="border-primary/30 shadow-card">
          <CardContent className="flex flex-col sm:flex-row items-end gap-4 p-6">
            <div className="flex-1 w-full">
              <Label htmlFor="budget">Set your monthly budget (₹)</Label>
              <Input
                id="budget"
                type="number"
                placeholder="e.g. 50000"
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                className="mt-1"
              />
            </div>
            <Button onClick={handleSetBudget} className="gradient-primary text-primary-foreground hover:opacity-90">
              Set Budget
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Monthly Budget" value={`₹${budget.toLocaleString()}`} icon={Wallet} variant="primary" />
        <StatCard title="Total Spent" value={`₹${totalSpent.toLocaleString()}`} icon={TrendingUp} variant={totalSpent > budget && budget > 0 ? "destructive" : "default"} />
        <StatCard title="Remaining" value={`₹${remaining.toLocaleString()}`} icon={TrendingDown} variant={remaining < 0 ? "destructive" : "default"} />
        <StatCard title="Savings" value={`₹${Math.max(0, remaining).toLocaleString()}`} icon={PiggyBank} variant="primary" />
      </div>

      {insights.length > 0 && (
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="font-display text-lg">Smart Insights</CardTitle>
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

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="font-display text-lg">Recent Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          {recentExpenses.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">No expenses yet. Start by adding one!</p>
          ) : (
            <div className="space-y-2">
              {recentExpenses.map((exp) => (
                <div key={exp.id} className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-secondary/50">
                  <div>
                    <p className="text-sm font-medium text-card-foreground">{CATEGORY_LABELS[exp.category]}</p>
                    <p className="text-xs text-muted-foreground">{format(new Date(exp.date), "MMM d, yyyy")}{exp.notes ? ` · ${exp.notes}` : ""}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-card-foreground">₹{exp.amount.toLocaleString()}</span>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => { removeExpense(exp.id); toast.success("Expense removed"); }}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
