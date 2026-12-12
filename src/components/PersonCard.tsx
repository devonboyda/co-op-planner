
import type { Person } from "../types/scheduler";
import PersonCharacter from "./PersonCharacter";

type PersonCardProps = {
  person: Person;
  assigned: boolean;
  hasConflict: boolean;
  onMouseDown: (
    event: React.MouseEvent<HTMLDivElement>,
    person: Person
  ) => void;
  onEdit: (person: Person) => void;
  onDelete: (person: Person) => void;
};

function PersonCard({
  person,
  assigned,
  hasConflict,
  onMouseDown,
  onEdit,
  onDelete,  
}: PersonCardProps) {
  return (
    <div
      className={`person ${assigned ? "assigned" : ""}`}
      onMouseDown={(event) => onMouseDown(event, person)}
    >
      <div className="person-sprite">
        <PersonCharacter person={person} />
      </div>

      <div className="person-info">
        <div className="person-name">
          {person.name}
        </div>

        {hasConflict ? (
          <div className="person-status conflict">
            Conflict
          </div>
        ) : assigned ? (
          <div className="person-status">
            Scheduled
          </div>
        ) : null}
      </div>

      <button
        type="button"
        className="edit-person-button"
        onMouseDown={(event) => event.stopPropagation()}
        onClick={() => onEdit(person)}
      >
        Edit
      </button>
      <button
        type="button"
        className="delete-person-button"
        onMouseDown={(event) => event.stopPropagation()}
        onClick={() => onDelete(person)}
      >
        Delete
      </button>      
    </div>
  );
}

export default PersonCard;
