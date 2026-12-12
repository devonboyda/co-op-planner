
import { useState } from "react";

type AddPersonFormProps = {
  onAddPerson: (name: string, emoji: string) => void;
  onCancel: () => void;
};

const availableEmojis = [
  "👤", "👨", "👩", "🧔", "👦", "👧",
  "👶", "🧑", "👴", "👵", "👨‍👩‍👧", "🧑‍🤝‍🧑",
];

function AddPersonForm({
  onAddPerson,
  onCancel,
}: AddPersonFormProps) {
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("👤");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      return;
    }

    onAddPerson(trimmedName, emoji);
  };

  return (
    <form className="add-person-form" onSubmit={handleSubmit}>
      <h3>Add Person</h3>

      <label htmlFor="person-name">Name</label>
      <input
        id="person-name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter person's name"
        autoFocus
        required
      />

      <label htmlFor="person-emoji">Choose an emoji</label>
      <select
        id="person-emoji"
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
        <button type="submit">Add Person</button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default AddPersonForm;
