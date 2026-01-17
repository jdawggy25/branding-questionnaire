import { QuestionnairePage } from "../questionnaire-types";

export const brandingPages: QuestionnairePage[] = [
  {
    id: "basics",
    title: "The Basics",
    description: "What's your business?",
    section: "basics",
    part: 1,
    partTitle: "Basics",
  },
  {
    id: "logo",
    title: "Logo",
    description: "What kind of logo?",
    section: "logo",
    part: 2,
    partTitle: "Logo",
  },
  {
    id: "colors",
    title: "Colors",
    description: "What colors?",
    section: "colors",
    part: 3,
    partTitle: "Colors",
  },
  {
    id: "typography",
    title: "Typography",
    description: "What fonts?",
    section: "typography",
    part: 4,
    partTitle: "Type",
  },
  {
    id: "personality",
    title: "Personality",
    description: "What's the vibe?",
    section: "personality",
    part: 5,
    partTitle: "Vibe",
  },
  {
    id: "inspiration",
    title: "Inspiration",
    description: "What do you like?",
    section: "inspiration",
    part: 6,
    partTitle: "Inspo",
  },
  {
    id: "deliverables",
    title: "Deliverables",
    description: "What do you need?",
    section: "deliverables",
    part: 7,
    partTitle: "Deliverables",
  },
];

export const brandingTotalParts = 7;
