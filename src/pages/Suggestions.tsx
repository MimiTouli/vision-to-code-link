import { useState } from "react";
import { Lightbulb } from "lucide-react";
import { SuggestionCard } from "@/components/SuggestionCard";
import { suggestions as initialSuggestions } from "@/data/suggestions";
import { useToast } from "@/hooks/use-toast";
import BottomNav from "@/components/BottomNav";

const Suggestions = () => {
  const [suggestions, setSuggestions] = useState(initialSuggestions);
  const { toast } = useToast();

  const handleAccept = (id: string, title: string) => {
    setSuggestions(suggestions.filter(s => s.id !== id));
    toast({
      title: "Rappel ajouté",
      description: `"${title}" a été ajouté à vos rappels`,
    });
  };

  const handleRefuse = (id: string) => {
    setSuggestions(suggestions.filter(s => s.id !== id));
    toast({
      title: "Suggestion refusée",
      description: "La suggestion a été supprimée",
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col pb-20">
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-8">
          <header className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2">
              <Lightbulb className="w-8 h-8 text-foreground" />
              <h1 className="text-3xl font-bold text-foreground">
                Suggestions
              </h1>
            </div>
            <p className="text-muted-foreground">
              Des rappels personnalisés pour vous
            </p>
          </header>

          {suggestions.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                Aucune suggestion pour le moment
              </p>
            </div>
          ) : (
            <section className="space-y-3" aria-label="Liste des suggestions">
              {suggestions.map((suggestion) => (
                <SuggestionCard
                  key={suggestion.id}
                  type={suggestion.type}
                  title={suggestion.title}
                  subtitle={suggestion.subtitle}
                  reason={suggestion.reason}
                  onAccept={() => handleAccept(suggestion.id, suggestion.title)}
                  onRefuse={() => handleRefuse(suggestion.id)}
                />
              ))}
            </section>
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Suggestions;
