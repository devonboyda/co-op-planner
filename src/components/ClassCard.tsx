import { formatTime } from "../utils/time";
import DropZone from "./DropZone";

import type {
  AssignmentRole,
  ClassItem,
  Person,
} from "../types/scheduler";

type ClassCardProps = {
  classItem: ClassItem;
  isAssignmentConflicting: (
    classId: number,
    role: AssignmentRole
  ) => boolean;  
  onMouseDown: (
    event: React.MouseEvent<HTMLDivElement>,
    person: Person,
    sourceClassId?: number,
    sourceRole?: AssignmentRole
  ) => void;
  hoveredDropZone: string | null;
  onRemove: (classId: number, role: AssignmentRole) => void;
  setHoveredDropZone: React.Dispatch<
    React.SetStateAction<string | null>
  >;
  onEdit: (classItem: ClassItem) => void;
  onDelete: (classItem: ClassItem) => void;
};

function ClassCard({
  classItem,
  isAssignmentConflicting,
  onMouseDown,
  hoveredDropZone,
  setHoveredDropZone,
  onEdit,
  onDelete,
  onRemove,
}: ClassCardProps) {
  return (
    <div className="class-row">
      <div className="class-time">
        {formatTime(classItem.startTime)} –{" "}
        {formatTime(classItem.endTime)}
      </div>

      <div className="class-card">
        <div className="class-header">
          <h2>{classItem.name}</h2>

          <div className="class-actions">
            <button
              className="class-menu-button"
              type="button"
              onClick={() => onEdit(classItem)}
              aria-label={`Edit ${classItem.name}`}
            >
              Edit
            </button>

            <button
              className="class-menu-button delete-button"
              type="button"
              onClick={() => onDelete(classItem)}
              aria-label={`Delete ${classItem.name}`}
            >
              Delete
            </button>
          </div>
        </div>

        <DropZone
          label="Leader"
          person={classItem.leader}
          classId={classItem.id}
          role="leader"
          isConflicting={isAssignmentConflicting(classItem.id, "leader")}
          onRemove={onRemove}
          onMouseDown={onMouseDown}
          hoveredDropZone={hoveredDropZone}
          setHoveredDropZone={setHoveredDropZone}
        />

        <DropZone
          label="Assistant"
          person={classItem.assistant}
          classId={classItem.id}
          role="assistant"
          isConflicting={isAssignmentConflicting(classItem.id, "assistant")}
          onRemove={onRemove}
          onMouseDown={onMouseDown}
          hoveredDropZone={hoveredDropZone}
          setHoveredDropZone={setHoveredDropZone}
        />
      </div>
    </div>
  );
}

export default ClassCard;