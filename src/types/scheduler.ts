export type Person = {
  id: number;
  name: string;
  emoji: string;
  character: string;
};

export type Weekday =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday";

export type ClassItem = {
  id: number;
  day: Weekday;
  startTime: string;
  endTime: string;
  name: string;
  leader: Person | null;
  assistant: Person | null;
};

export type DraggedPerson = {
  person: Person;
  x: number;
  y: number;
  sourceClassId?: number;
  sourceRole?: AssignmentRole;
};

export type AssignmentRole = "leader" | "assistant";