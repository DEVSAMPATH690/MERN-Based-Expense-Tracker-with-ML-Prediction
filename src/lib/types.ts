export interface Expense {
  id: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  notes?: string;
}

export type ExpenseCategory =
  | "rent"
  | "bills"
  | "emi"
  | "food"
  | "travel"
  | "entertainment"
  | "shopping"
  | "savings"
  | "others";

export const FIXED_CATEGORIES: ExpenseCategory[] = ["rent", "bills", "emi"];
export const VARIABLE_CATEGORIES: ExpenseCategory[] = ["food", "travel", "entertainment", "shopping", "savings", "others"];
export const ALL_CATEGORIES: ExpenseCategory[] = [...FIXED_CATEGORIES, ...VARIABLE_CATEGORIES];

export const CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  rent: "Rent",
  bills: "Bills",
  emi: "EMIs",
  food: "Food",
  travel: "Travel",
  entertainment: "Entertainment",
  shopping: "Shopping",
  savings: "Savings",
  others: "Others",
};

export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  rent: "hsl(200, 80%, 50%)",
  bills: "hsl(262, 83%, 58%)",
  emi: "hsl(340, 82%, 52%)",
  food: "hsl(25, 95%, 53%)",
  travel: "hsl(43, 96%, 56%)",
  entertainment: "hsl(291, 64%, 42%)",
  shopping: "hsl(199, 89%, 48%)",
  savings: "hsl(160, 84%, 39%)",
  others: "hsl(220, 10%, 46%)",
};

export interface UserProfile {
  name: string;
  email: string;
  monthlyBudget: number;
}

export interface Prediction {
  predictedTotal: number;
  trend: "increasing" | "decreasing" | "stable";
  trendPercentage: number;
  overBudget: boolean;
}

export interface Insight {
  type: "warning" | "tip" | "alert";
  message: string;
  icon: string;
}
