import type { Person } from "../types/scheduler";

type PersonCharacterProps = {
  person: Person;
  state?: "idle" | "grabbed" | "flailing" | "landing";
};

function PersonCharacter({
  person,
  state = "idle",
}: PersonCharacterProps) {
  return (
    <div
      className={`character character-${state}`}
      aria-label={person.name}
    >
      {person.character ? (
        <img
          src={person.character}
          alt={person.name}
          className="character-image"
          draggable={false}
        />
      ) : (
        <span className="character-emoji">
          {person.emoji}
        </span>
      )}
    </div>
  );
}

export default PersonCharacter;