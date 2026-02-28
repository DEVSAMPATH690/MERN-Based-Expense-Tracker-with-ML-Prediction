import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Expense, UserProfile } from "./types";

interface ExpenseState {
  user: UserProfile | null;
  expenses: Expense[];
  isAuthenticated: boolean;
  setUser: (user: UserProfile) => void;
  setBudget: (budget: number) => void;
  addExpense: (expense: Expense) => void;
  removeExpense: (id: string) => void;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
}

export const useExpenseStore = create<ExpenseState>()(
  persist(
    (set, get) => ({
      user: null,
      expenses: [],
      isAuthenticated: false,
      setUser: (user) => set({ user }),
      setBudget: (budget) =>
        set((state) => ({
          user: state.user ? { ...state.user, monthlyBudget: budget } : null,
        })),
      addExpense: (expense) =>
        set((state) => ({ expenses: [...state.expenses, expense] })),
      removeExpense: (id) =>
        set((state) => ({
          expenses: state.expenses.filter((e) => e.id !== id),
        })),
      login: (email: string, _password: string) => {
        const stored = localStorage.getItem("registered_users");
        if (stored) {
          const users = JSON.parse(stored);
          const found = users.find((u: any) => u.email === email);
          if (found) {
            set({
              isAuthenticated: true,
              user: { name: found.name, email: found.email, monthlyBudget: found.monthlyBudget || 0 },
            });
            return true;
          }
        }
        return false;
      },
      register: (name: string, email: string, _password: string) => {
        const stored = localStorage.getItem("registered_users");
        const users = stored ? JSON.parse(stored) : [];
        if (users.find((u: any) => u.email === email)) return false;
        users.push({ name, email, monthlyBudget: 0 });
        localStorage.setItem("registered_users", JSON.stringify(users));
        set({
          isAuthenticated: true,
          user: { name, email, monthlyBudget: 0 },
        });
        return true;
      },
      logout: () => set({ isAuthenticated: false, user: null }),
    }),
    { name: "expense-tracker-store" }
  )
);
