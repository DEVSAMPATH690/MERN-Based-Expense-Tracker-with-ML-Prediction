import { type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  trend?: string;
  variant?: "default" | "primary" | "destructive";
}

export function StatCard({ title, value, icon: Icon, trend, variant = "default" }: StatCardProps) {
  return (
    <Card className="shadow-card hover:shadow-card-hover transition-shadow duration-300">
      <CardContent className="flex items-center gap-4 p-6">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
            variant === "primary"
              ? "gradient-primary"
              : variant === "destructive"
              ? "bg-destructive/10"
              : "bg-secondary"
          }`}
        >
          <Icon
            className={`h-6 w-6 ${
              variant === "primary"
                ? "text-primary-foreground"
                : variant === "destructive"
                ? "text-destructive"
                : "text-muted-foreground"
            }`}
          />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-display font-bold text-card-foreground">{value}</p>
          {trend && <p className="text-xs text-muted-foreground mt-0.5">{trend}</p>}
        </div>
      </CardContent>
    </Card>
  );
}
