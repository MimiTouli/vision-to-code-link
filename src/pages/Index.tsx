import { Calendar, Phone, MapPin, Bell } from "lucide-react";
import { ReminderCard } from "@/components/ReminderCard";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-8">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-foreground">
              Bonjour ! 👋
            </h1>
            <p className="text-muted-foreground">
              Voici ce qu'Oryn a préparé pour vous
            </p>
          </div>

          {/* Reminders */}
          <div className="space-y-3">
            <ReminderCard
              icon={Calendar}
              iconColor="icon-calendar"
              title="Anniversaire de Marie dans 3 jours"
              subtitle="12 Mars"
            />
            <ReminderCard
              icon={Phone}
              iconColor="icon-phone"
              title="Appeler maman - Vous ne l'avez pas contactée depuis 1 semaine"
              subtitle="Aujourd'hui"
            />
            <ReminderCard
              icon={MapPin}
              iconColor="icon-location"
              title="Acheter du pain - Vous êtes près de la boulangerie"
              subtitle="Maintenant"
            />
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <footer className="pb-8 px-6">
        <div className="max-w-md mx-auto">
          <button className="w-full flex items-center justify-center gap-2 py-3 text-sm font-medium text-foreground hover:text-muted-foreground transition-colors">
            <Bell className="w-4 h-4" />
            Reminders
          </button>
        </div>
      </footer>
    </div>
  );
};

export default Index;
