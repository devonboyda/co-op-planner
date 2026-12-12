import PersonCharacter from "./PersonCharacter";

import type {
  AssignmentRole,
  Person,
} from "../types/scheduler";

type DropZoneProps = {
  label: string;
  person: Person | null;
  classId: number;
  role: AssignmentRole;
  isConflicting: boolean;
  onMouseDown: (
    event: React.MouseEvent<HTMLDivElement>,
    person: Person,
    sourceClassId?: number,
    sourceRole?: AssignmentRole
  ) => void;
  onRemove: (classId: number, role: AssignmentRole) => void;
  hoveredDropZone: string | null;
  setHoveredDropZone: React.Dispatch<
    React.SetStateAction<string | null>
  >;
};

function DropZone({
  label,
  person,
  classId,
  role,
  isConflicting,
  onMouseDown,
  onRemove,
  hoveredDropZone,
  setHoveredDropZone,
}: DropZoneProps) {
  const zoneId = `${classId}-${role}`;

  const isHovered = hoveredDropZone === zoneId;

  return (
    <div className="assignment">
      <span className="assignment-label">
        {label}
      </span>

      <div
        className={`drop-zone ${
          person ? "filled" : ""
        } ${isHovered ? "drop-hover" : ""} ${
          isConflicting ? "conflict-highlight" : ""
        }`}
        onMouseEnter={() =>
          setHoveredDropZone(zoneId)
        }
        onMouseLeave={() =>
          setHoveredDropZone(null)
        }
      >
        {person ? (
          <div
            className="assigned-person"
            onMouseDown={(event) => {
              if (person) {
                onMouseDown(event, person, classId, role);
              }
            }}
          >
            <span className="assigned-sprite">
              <PersonCharacter person={person} />
            </span>

            <span>{person.name}</span>
            {isConflicting && (
              <span className="conflict-label">
                Conflict
              </span>
            )}
            <button
              type="button"
              className="remove-assignment"
              onClick={() => onRemove(classId, role)}
              onMouseDown={(event) => event.stopPropagation()}
              aria-label={`Remove ${person.name} as ${label}`}
            >
              ×
            </button>
          </div>
        ) : (
          `Drop ${label.toLowerCase()} here`
        )}
      </div>
    </div>
  );
}

export default DropZone;