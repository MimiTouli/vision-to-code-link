import { Reminder } from "@/types/reminder";

export const reminders: Reminder[] = [
  {
    id: "1",
    type: "calendar",
    title: "Anniversaire de Marie dans 3 jours",
    subtitle: "12 Mars",
  },
  {
    id: "2",
    type: "phone",
    title: "Appeler maman - Vous ne l'avez pas contactée depuis 1 semaine",
    subtitle: "Aujourd'hui",
  },
  {
    id: "3",
    type: "location",
    title: "Acheter du pain - Vous êtes près de la boulangerie",
    subtitle: "Maintenant",
  },
];
