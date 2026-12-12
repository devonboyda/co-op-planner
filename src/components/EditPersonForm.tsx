
import { useState } from "react";
import type { Person } from "../types/scheduler";

type EditPersonFormProps = {
  person: Person;
  onSave: (person: Person) => void;
  onCancel: () => void;
};

const availableEmojis = [
  "👤", "👨", "👩", "🧔", "👦", "👧",
  "👶", "🧑", "👴", "👵", "👨‍👩‍👧", "🧑‍🤝‍🧑",
];

function EditPersonForm({
  person,
  onSave,
  onCancel,
}: EditPersonFormProps) {
  const [name, setName] = useState(person.name);
  const [emoji, setEmoji] = useState(person.emoji);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      return;
    }

    onSave({
      ...person,
      name: trimmedName,
      emoji,
    });
  };

  return (
    <form className="add-person-form" onSubmit={handleSubmit}>
      <h3>Edit Person</h3>

      <label htmlFor="edit-person-name">Name</label>
      <input
        id="edit-person-name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
        autoFocus
      />

      <label htmlFor="edit-person-emoji">Choose an emoji</label>
      <select
        id="edit-person-emoji"
        value={emoji}
        onChange={(event) => setEmoji(event.target.value)}
      >
        {availableEmojis.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <div className="person-form-actions">
        <button type="submit">Save Changes</button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default EditPersonForm;