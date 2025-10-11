import { Bell } from "lucide-react";
import { ReminderCard } from "@/components/ReminderCard";
import { reminders } from "@/data/reminders";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-8">
          <header className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-foreground">
              Bonjour ! 👋
            </h1>
            <p className="text-muted-foreground">
              Voici ce qu'Oryn a préparé pour vous
            </p>
          </header>

          <section className="space-y-3" aria-label="Liste des rappels">
            {reminders.map((reminder) => (
              <ReminderCard
                key={reminder.id}
                type={reminder.type}
                title={reminder.title}
                subtitle={reminder.subtitle}
              />
            ))}
          </section>
        </div>
      </main>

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
