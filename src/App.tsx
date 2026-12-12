import { useEffect, useState } from "react";
import "./App.css";

import AddClassForm from "./components/AddClassForm";
import ClassCard from "./components/ClassCard";
import DraggedPerson from "./components/DraggedPerson";
import EditClassForm from "./components/EditClassForm";
import PeoplePanel from "./components/PeoplePanel";

import { initialClasses } from "./data/initialData";

import {
  getPeople,
  createPerson,
  updatePerson as updatePersonApi,
  deletePerson as deletePersonApi,
} from "./services/peopleApi";

import type {
  ClassItem,
  Weekday,
  AssignmentRole,
  Person,
  DraggedPerson as DraggedPersonType,
} from "./types/scheduler";

function App() {
  const [people, setPeople] = useState<Person[]>([]);

  const [classes, setClasses] =
    useState<ClassItem[]>(initialClasses);

  const [draggedPerson, setDraggedPerson] =
    useState<DraggedPersonType | null>(null);

  const [hoveredDropZone, setHoveredDropZone] =
    useState<string | null>(null);

  const [showAddClass, setShowAddClass] =
    useState(false);

  const [showAddPerson, setShowAddPerson] =
    useState(false);

  const [editingPerson, setEditingPerson] =
    useState<Person | null>(null);    

  const [editingClass, setEditingClass] =
    useState<ClassItem | null>(null);

  const [selectedDay, setSelectedDay] =
    useState<Weekday>("Monday");

useEffect(() => {
  const loadPeople = async () => {
    try {
      const data = await getPeople();
      setPeople(data);
    } catch (error) {
      console.error("Failed to load people:", error);
    }
  };

  loadPeople();
}, []);

const startDragging = (
  event: React.MouseEvent<HTMLDivElement>,
  person: Person,
  sourceClassId?: number,
  sourceRole?: AssignmentRole
) => {
  event.preventDefault();

  setDraggedPerson({
    person,
    x: event.clientX,
    y: event.clientY,
    sourceClassId,
    sourceRole,
  });
};

  const handleMouseMove = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    if (!draggedPerson) {
      return;
    }

    setDraggedPerson({
      ...draggedPerson,
      x: event.clientX,
      y: event.clientY,
    });
  };

  const handleMouseUp = () => {
    if (!draggedPerson) {
      return;
    }

    if (hoveredDropZone) {
      const [classIdString, role] =
        hoveredDropZone.split("-");

      const classId = Number(classIdString);

      if (
        role === "leader" ||
        role === "assistant"
      ) {
        movePerson(
          classId,
          role,
          draggedPerson.person,
          draggedPerson.sourceClassId,
          draggedPerson.sourceRole
        );
      }
    } else if (
      draggedPerson.sourceClassId !== undefined &&
      draggedPerson.sourceRole !== undefined
    ) {
      removePerson(
        draggedPerson.sourceClassId,
        draggedPerson.sourceRole
      );
    }

    setDraggedPerson(null);
    setHoveredDropZone(null);
  };

  const removePerson = (
    classId: number,
    role: AssignmentRole
  ) => {
    setClasses((currentClasses) =>
      currentClasses.map((classItem) => {
        if (classItem.id !== classId) {
          return classItem;
        }

        return {
          ...classItem,
          [role]: null,
        };
      })
    );
  };

  const movePerson = (
    classId: number,
    role: AssignmentRole,
    person: Person,
    sourceClassId?: number,
    sourceRole?: AssignmentRole
  ) => {
    setClasses((currentClasses) => {
      const destination = currentClasses.find(
        (item) => item.id === classId
      );

      if (!destination) {
        return currentClasses;
      }

      const otherRole: AssignmentRole =
        role === "leader" ? "assistant" : "leader";

      const alreadyInOtherRole =
        destination[otherRole]?.id === person.id;

      const movingFromThatSlot =
        sourceClassId === classId &&
        sourceRole === otherRole;

      if (alreadyInOtherRole && !movingFromThatSlot) {
        return currentClasses;
      }

      return currentClasses.map((classItem) => {
        const updatedClass = { ...classItem };

        if (
          classItem.id === sourceClassId &&
          sourceRole
        ) {
          updatedClass[sourceRole] = null;
        }

        if (classItem.id === classId) {
          updatedClass[role] = person;
        }

        return updatedClass;
      });
    });
  };

  const isPersonAssigned = (personId: number) => {
    return classes.some(
      (classItem) =>
        classItem.day === selectedDay &&
        (classItem.leader?.id === personId ||
          classItem.assistant?.id === personId)
    );
  };

  const hasScheduleConflict = (personId: number) => {
    const personClasses = classes.filter(
      (classItem) =>
        classItem.day === selectedDay &&
        (classItem.leader?.id === personId ||
          classItem.assistant?.id === personId)
    );

    for (let i = 0; i < personClasses.length; i++) {
      for (let j = i + 1; j < personClasses.length; j++) {
        const first = personClasses[i];
        const second = personClasses[j];

        if (
          first.startTime < second.endTime &&
          second.startTime < first.endTime
        ) {
          return true;
        }
      }
    }

    return false;
  };

  const isAssignmentConflicting = (
    classId: number,
    role: AssignmentRole
  ) => {
    const currentClass = classes.find(
      (item) => item.id === classId
    );

    if (!currentClass) {
      return false;
    }

    const person = currentClass[role];

    if (!person) {
      return false;
    }

    return classes.some((otherClass) => {
      if (
        otherClass.id === classId ||
        otherClass.day !== currentClass.day
      ) {
        return false;
      }

      const personIsAssigned =
        otherClass.leader?.id === person.id ||
        otherClass.assistant?.id === person.id;

      return (
        personIsAssigned &&
        currentClass.startTime < otherClass.endTime &&
        otherClass.startTime < currentClass.endTime
      );
    });
  };

  const addPerson = async (name: string, emoji: string) => {
    try {
      const newPerson = await createPerson({
        name,
        emoji,
        character: "",
      });

      setPeople((currentPeople) => [
        ...currentPeople,
        newPerson,
      ]);

      setShowAddPerson(false);
    } catch (error) {
      console.error("Failed to add person:", error);
      alert("Could not save the person. Please try again.");
    }
  };

  const updatePerson = async (
    updatedPerson: Person
  ) => {
    try {
      const savedPerson = await updatePersonApi(
        updatedPerson.id,
        {
          name: updatedPerson.name,
          emoji: updatedPerson.emoji,
          character: updatedPerson.character,
        }
      );

      setPeople((currentPeople) =>
        currentPeople.map((person) =>
          person.id === savedPerson.id
            ? savedPerson
            : person
        )
      );

      // Keep existing class assignments in sync.
      setClasses((currentClasses) =>
        currentClasses.map((classItem) => ({
          ...classItem,
          leader:
            classItem.leader?.id === savedPerson.id
              ? savedPerson
              : classItem.leader,
          assistant:
            classItem.assistant?.id === savedPerson.id
              ? savedPerson
              : classItem.assistant,
        }))
      );

      setEditingPerson(null);
    } catch (error) {
      console.error("Failed to update person:", error);
      alert("Could not update the person. Please try again.");
    }
  };

  const deletePerson = async (person: Person) => {
    const confirmed = window.confirm(
      `Delete ${person.name}?\n\nThis will also remove them from all class assignments.`
    );

    if (!confirmed) {
      return;
    }

    try {
      await deletePersonApi(person.id);

      // Remove the person from the people list.
      setPeople((currentPeople) =>
        currentPeople.filter(
          (item) => item.id !== person.id
        )
      );

      // Clear their existing class assignments.
      setClasses((currentClasses) =>
        currentClasses.map((classItem) => ({
          ...classItem,
          leader:
            classItem.leader?.id === person.id
              ? null
              : classItem.leader,
          assistant:
            classItem.assistant?.id === person.id
              ? null
              : classItem.assistant,
        }))
      );

      if (editingPerson?.id === person.id) {
        setEditingPerson(null);
      }
    } catch (error) {
      console.error("Failed to delete person:", error);
      alert("Could not delete the person. Please try again.");
    }
  };

  const addClass = (
    name: string,
    day: Weekday,
    startTime: string,
    endTime: string
  ) => {
    const newClass: ClassItem = {
      id: Date.now(),
      day,
      startTime,
      endTime,
      name,
      leader: null,
      assistant: null,
    };

    setClasses((currentClasses) =>
      [...currentClasses, newClass].sort(
        (a, b) =>
          a.startTime.localeCompare(
            b.startTime
          )
      )
    );

    setShowAddClass(false);
  };

  const editClass = (
    classId: number,
    name: string,
    day: Weekday,
    startTime: string,
    endTime: string
  ) => {
    setClasses((currentClasses) =>
      [...currentClasses]
        .map((classItem) =>
          classItem.id === classId
            ? {
                ...classItem,
                name,
                day,
                startTime,
                endTime,
              }
            : classItem
        )
        .sort((a, b) =>
          a.startTime.localeCompare(
            b.startTime
          )
        )
    );

    setEditingClass(null);
  };

  const deleteClass = (classItem: ClassItem) => {
    const confirmed = window.confirm(
      `Delete "${classItem.name}"?\n\n` +
        "This will remove the class and its assignments."
    );

    if (!confirmed) {
      return;
    }

    setClasses((currentClasses) =>
      currentClasses.filter(
        (item) => item.id !== classItem.id
      )
    );
  };

  const visibleClasses = classes
    .filter(
      (classItem) =>
        classItem.day === selectedDay
    )
    .sort((a, b) =>
      a.startTime.localeCompare(b.startTime)
    );

  return (
    <div
      className="app"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      <header className="header">
        <h1>Co-op Planner</h1>
        <p>Weekly Schedule</p>
      </header>

      <main className="planner">
        <PeoplePanel
          people={people}
          isPersonAssigned={isPersonAssigned}
          hasScheduleConflict={hasScheduleConflict}
          onMouseDown={startDragging}
          onAddPerson={() => setShowAddPerson(true)}
          showAddPerson={showAddPerson}
          onAddPersonSubmit={addPerson}
          onCancelAddPerson={() => setShowAddPerson(false)}      
          onEditPerson={(person) => {
            setShowAddPerson(false);
            setEditingPerson(person);
          }}
          editingPerson={editingPerson}
          onSaveEditPerson={updatePerson}   
          onDeletePerson={deletePerson}                     
        />

        <section className="schedule">
          <div className="day-selector">
            {[
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
            ].map((day) => (
              <button
                key={day}
                type="button"
                className={
                  selectedDay === day
                    ? "day-button active"
                    : "day-button"
                }
                onClick={() =>
                  setSelectedDay(day as Weekday)
                }
              >
                {day}
              </button>
            ))}
          </div>

          {visibleClasses.map((classItem) => (
            <ClassCard
              key={classItem.id}
              classItem={classItem}
              isAssignmentConflicting={isAssignmentConflicting}
              onMouseDown={startDragging}
              hoveredDropZone={hoveredDropZone}
              setHoveredDropZone={
                setHoveredDropZone
              }
              onEdit={setEditingClass}
              onDelete={deleteClass}
              onRemove={removePerson}
            />
          ))}

          {showAddClass ? (
            <AddClassForm
              onAddClass={addClass}
              onCancel={() =>
                setShowAddClass(false)
              }
            />
          ) : (
            <button
              className="add-class-button"
              type="button"
              onClick={() =>
                setShowAddClass(true)
              }
            >
              + Add Class
            </button>
          )}
        </section>
      </main>

      {draggedPerson && (
        <DraggedPerson
          draggedPerson={draggedPerson}
        />
      )}

      {editingClass && (
        <EditClassForm
          classItem={editingClass}
          onSave={(
            name,
            day,
            startTime,
            endTime
          ) =>
            editClass(
              editingClass.id,
              name,
              day,
              startTime,
              endTime
            )
          }
          onCancel={() =>
            setEditingClass(null)
          }
        />
      )}
    </div>
  );
}

export default App;