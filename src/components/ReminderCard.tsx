import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ReminderCardProps {
  icon: LucideIcon;
  iconColor: string;
  title: string;
  subtitle: string;
}

export const ReminderCard = ({ icon: Icon, iconColor, title, subtitle }: ReminderCardProps) => {
  return (
    <Card className="reminder-card">
      <div className="flex items-start gap-4 p-5">
        <div className={`reminder-icon ${iconColor}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 space-y-1">
          <h3 className="text-sm font-medium text-foreground leading-tight">{title}</h3>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <span className="text-accent-foreground">🔔</span>
            {subtitle}
          </p>
        </div>
      </div>
    </Card>
  );
};
