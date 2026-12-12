import type {
  DraggedPerson as DraggedPersonType,
} from "../types/scheduler";

import PersonCharacter from "./PersonCharacter";

type DraggedPersonProps = {
  draggedPerson: DraggedPersonType;
};

function DraggedPerson({
  draggedPerson,
}: DraggedPersonProps) {
  return (
    <div
      className="dragged-character"
      style={{
        left: draggedPerson.x,
        top: draggedPerson.y,
      }}
    >
      <PersonCharacter
        person={draggedPerson.person}
        state="flailing"
      />

      <div className="dragged-name">
        {draggedPerson.person.name}
      </div>
    </div>
  );
}

export default DraggedPerson;