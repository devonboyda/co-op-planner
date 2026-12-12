import type { ClassItem, Person } from "../types/scheduler";

export const initialPeople: Person[] = [
  { id: 1, name: "Bob", emoji: "👨", character: "" },
  { id: 2, name: "Sarah", emoji: "👩", character: "" },
  { id: 3, name: "Mike", emoji: "🧔", character: "" },
  { id: 4, name: "Jenny", emoji: "👩", character: "" },
  { id: 5, name: "David", emoji: "👨", character: "" },
  { id: 6, name: "Lisa", emoji: "👩", character: "" },
];

export const initialClasses: ClassItem[] = [
  {
    id: 1,
    day: "Monday",
    startTime: "09:00",
    endTime: "10:00",
    name: "Science",
    leader: null,
    assistant: null,
  },
  {
    id: 2,
    day: "Monday",
    startTime: "10:00",
    endTime: "11:00",
    name: "Math",
    leader: null,
    assistant: null,
  },
  {
    id: 3,
    day: "Monday",
    startTime: "11:00",
    endTime: "12:00",
    name: "History",
    leader: null,
    assistant: null,
  },
];