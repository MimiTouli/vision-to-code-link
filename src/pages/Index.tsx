import { ReminderCard } from "@/components/ReminderCard";
import { reminders } from "@/data/reminders";
import BottomNav from "@/components/BottomNav";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col pb-20">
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

      <BottomNav />
    </div>
  );
};

export default Index;
