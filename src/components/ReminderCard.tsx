import { Calendar, Phone, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ReminderType } from "@/types/reminder";

interface ReminderCardProps {
  type: ReminderType;
  title: string;
  subtitle: string;
}

const iconConfig = {
  calendar: { Icon: Calendar, className: "icon-calendar" },
  phone: { Icon: Phone, className: "icon-phone" },
  location: { Icon: MapPin, className: "icon-location" },
};

export const ReminderCard = ({ type, title, subtitle }: ReminderCardProps) => {
  const { Icon, className } = iconConfig[type];

  return (
    <Card className="reminder-card">
      <div className="flex items-start gap-4 p-5">
        <div className={`reminder-icon ${className}`}>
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
