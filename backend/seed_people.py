
from app.database import SessionLocal
from app.models.person import Person


initial_people = [
    {"id": 1, "name": "Bob", "emoji": "👨"},
    {"id": 2, "name": "Sarah", "emoji": "👩"},
    {"id": 3, "name": "Mike", "emoji": "🧔"},
    {"id": 4, "name": "Jenny", "emoji": "👩"},
    {"id": 5, "name": "David", "emoji": "👨"},
    {"id": 6, "name": "Lisa", "emoji": "👩"},
]


def seed_people():
    with SessionLocal() as db:
        for person_data in initial_people:
            existing_person = db.get(Person, person_data["id"])

            if existing_person is not None:
                print(f"Skipping ID {person_data['id']}: already exists")
                continue

            person = Person(
                id=person_data["id"],
                name=person_data["name"],
                emoji=person_data["emoji"],
                character="",
            )

            db.add(person)

        db.commit()

    print("People seed completed.")


if __name__ == "__main__":
    seed_people()
