import { useState } from "react";
import type { Weekday } from "../types/scheduler";

type AddClassFormProps = {
  onAddClass: (
    name: string,
    day: Weekday,
    startTime: string,
    endTime: string
  ) => void;
  onCancel: () => void;
};

function AddClassForm({
  onAddClass,
  onCancel,
}: AddClassFormProps) {
  const [name, setName] = useState("");
  const [day, setDay] = useState<Weekday>("Monday");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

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

    onAddClass(
      name.trim(),
      day,
      startTime,
      endTime
    );
  };

  return (
    <form className="add-class-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="class-name">
          Class Name
        </label>

        <input
          id="class-name"
          type="text"
          value={name}
          onChange={(event) =>
            setName(event.target.value)
          }
          placeholder="e.g. Biology"
          autoFocus
        />
      </div>
      <div className="form-field">
        <label htmlFor="class-day">
          Day
        </label>

        <select
          id="class-day"
          value={day}
          onChange={(event) =>
            setDay(event.target.value as Weekday)
          }
        >
          <option value="Monday">Monday</option>
          <option value="Tuesday">Tuesday</option>
          <option value="Wednesday">
            Wednesday
          </option>
          <option value="Thursday">
            Thursday
          </option>
          <option value="Friday">Friday</option>
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="class-time">
          Start Time
        </label>

        <input
          id="class-time"
          type="time"
          value={startTime}
          onChange={(event) =>
            setStartTime(event.target.value)
          }
        />
        <input
          id="class-time"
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
          }
        >
          Add Class
        </button>
      </div>
    </form>
  );
}

export default AddClassForm;