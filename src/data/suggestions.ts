import { Suggestion } from "@/types/suggestion";

export const suggestions: Suggestion[] = [
  {
    id: "s1",
    type: "phone",
    title: "Appeler papa",
    subtitle: "Il y a 2 semaines",
    reason: "Vous ne l'avez pas contacté depuis longtemps",
  },
  {
    id: "s2",
    type: "calendar",
    title: "Préparer cadeau d'anniversaire Sophie",
    subtitle: "Dans 5 jours",
    reason: "Son anniversaire approche",
  },
  {
    id: "s3",
    type: "location",
    title: "Aller à la pharmacie",
    subtitle: "Vous êtes proche",
    reason: "Il y en a une près de vous",
  },
  {
    id: "s4",
    type: "calendar",
    title: "Réserver restaurant pour samedi",
    subtitle: "Dans 3 jours",
    reason: "Weekend qui approche",
  },
];
