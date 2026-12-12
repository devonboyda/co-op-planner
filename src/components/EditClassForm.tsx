import { useEffect, useState } from "react";

import type {
  ClassItem,
  Weekday,
} from "../types/scheduler";

type EditClassFormProps = {
  classItem: ClassItem;
  onSave: (
    name: string,
    day: Weekday,
    startTime: string,
    endTime: string
  ) => void;
  onCancel: () => void;
};

function EditClassForm({
  classItem,
  onSave,
  onCancel,
}: EditClassFormProps) {
    const [name, setName] = useState(classItem.name);
    const [day, setDay] = useState<Weekday>(classItem.day);
    const [startTime, setStartTime] = useState(classItem.startTime);
    const [endTime, setEndTime] = useState(classItem.endTime);

    const handleSubmit = (event: React.FormEvent) => {  
    event.preventDefault();

    if (
        !name.trim() ||
        !startTime ||
        !endTime
    ) {
        return;
    }

    if (endTime <= startTime) {
        return;
    }

    onSave(
        name.trim(),
        day,
        startTime,
        endTime
    );
    };

    useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
        onCancel();
        }
    };

    window.addEventListener(
        "keydown",
        handleKeyDown
    );

    return () => {
        window.removeEventListener(
        "keydown",
        handleKeyDown
        );
    };
    }, [onCancel]);

    return (
    <div
        className="modal-overlay"
        onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
            onCancel();
        }
        }}
    >
        <form
        className="edit-class-modal"
        onSubmit={handleSubmit}
        onMouseDown={(event) => event.stopPropagation()}
        >
        <div className="modal-header">
            <h2>Edit Class</h2>

            <button
            type="button"
            className="modal-close-button"
            onClick={onCancel}
            aria-label="Close"
            >
            ×
            </button>
        </div>

        <div className="form-field">
            <label htmlFor={`edit-name-${classItem.id}`}>
            Class Name
            </label>

            <input
            id={`edit-name-${classItem.id}`}
            type="text"
            value={name}
            onChange={(event) =>
                setName(event.target.value)
            }
            autoFocus
            />
        </div>

        <div className="form-field">
        <label htmlFor={`edit-day-${classItem.id}`}>
            Day
        </label>

        <select
            id={`edit-day-${classItem.id}`}
            value={day}
            onChange={(event) =>
            setDay(event.target.value as Weekday)
            }
        >
            <option value="Monday">Monday</option>
            <option value="Tuesday">Tuesday</option>
            <option value="Wednesday">Wednesday</option>
            <option value="Thursday">Thursday</option>
            <option value="Friday">Friday</option>
        </select>
        </div>

        <div className="form-field">
        <label htmlFor={`edit-start-time-${classItem.id}`}>
            Start Time
        </label>

        <input
            id={`edit-start-time-${classItem.id}`}
            type="time"
            value={startTime}
            onChange={(event) =>
            setStartTime(event.target.value)
            }
        />
        </div>

        <div className="form-field">
        <label htmlFor={`edit-end-time-${classItem.id}`}>
            End Time
        </label>

        <input
            id={`edit-end-time-${classItem.id}`}
            type="time"
            value={endTime}
            onChange={(event) =>
            setEndTime(event.target.value)
            }
        />
        </div>

        <div className="form-actions">
            <button
            type="button"
            onClick={onCancel}
            >
            Cancel
            </button>

            <button
            type="submit"
            disabled={
                !name.trim() ||
                !startTime ||
                !endTime
            }>
            Submit
            </button>
        </div>
        </form>
    </div>
    );
}

export default EditClassForm;