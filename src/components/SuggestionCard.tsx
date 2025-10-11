import { Calendar, Phone, MapPin, Check, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SuggestionType } from "@/types/suggestion";
import { cn } from "@/lib/utils";

interface SuggestionCardProps {
  type: SuggestionType;
  title: string;
  subtitle: string;
  reason: string;
  onAccept: () => void;
  onRefuse: () => void;
}

const iconMap = {
  calendar: Calendar,
  phone: Phone,
  location: MapPin,
};

export const SuggestionCard = ({
  type,
  title,
  subtitle,
  reason,
  onAccept,
  onRefuse,
}: SuggestionCardProps) => {
  const Icon = iconMap[type];

  return (
    <Card className="reminder-card p-4">
      <div className="flex gap-3">
        <div className={cn("reminder-icon", `icon-${type}`)}>
          <Icon className="w-5 h-5" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-foreground leading-snug mb-1">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground mb-1">{subtitle}</p>
          <p className="text-xs text-muted-foreground italic">{reason}</p>
          
          <div className="flex gap-2 mt-3">
            <Button
              onClick={onAccept}
              size="sm"
              className="flex-1"
            >
              <Check className="w-4 h-4 mr-1" />
              Accepter
            </Button>
            <Button
              onClick={onRefuse}
              size="sm"
              variant="outline"
              className="flex-1"
            >
              <X className="w-4 h-4 mr-1" />
              Refuser
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};
