
import type { Person } from "../types/scheduler";
import PersonCard from "./PersonCard";
import AddPersonForm from "./AddPersonForm";
import EditPersonForm from "./EditPersonForm";

type PeoplePanelProps = {
  people: Person[];
  isPersonAssigned: (personId: number) => boolean;
  hasScheduleConflict: (personId: number) => boolean;
  onMouseDown: (
    event: React.MouseEvent<HTMLDivElement>,
    person: Person
  ) => void;
  onAddPerson: () => void;
  showAddPerson: boolean;
  onAddPersonSubmit: (name: string, emoji: string) => void;
  onCancelAddPerson: () => void;
  onEditPerson: (person: Person | null) => void;
  editingPerson: Person | null;
  onSaveEditPerson: (person: Person) => void;
  onDeletePerson: (person: Person) => void;
};

function PeoplePanel({
  people,
  isPersonAssigned,
  hasScheduleConflict,
  onMouseDown,
  onAddPerson,
  showAddPerson,
  onAddPersonSubmit,
  onCancelAddPerson,
  onEditPerson,
  editingPerson,
  onSaveEditPerson,    
  onDeletePerson,
}: PeoplePanelProps) {
  return (
    <aside className="people-panel">
      <h2>Available People</h2>

      <button
        type="button"
        className="add-person-button"
        onClick={onAddPerson}
      >
        + Add Person
      </button>

      {showAddPerson && (
        <AddPersonForm
          onAddPerson={onAddPersonSubmit}
          onCancel={onCancelAddPerson}
        />
      )}

      {editingPerson && (
        <EditPersonForm
          person={editingPerson}
          onSave={onSaveEditPerson}
          onCancel={() => onEditPerson(null)}
        />
      )}

      <div className="people-list">
        {people.map((person) => (
          <PersonCard
            key={person.id}
            person={person}
            assigned={isPersonAssigned(person.id)}
            hasConflict={hasScheduleConflict(person.id)}
            onMouseDown={onMouseDown}
            onEdit={onEditPerson}
            onDelete={onDeletePerson}
          />
        ))}
      </div>
    </aside>
  );
}

export default PeoplePanel;