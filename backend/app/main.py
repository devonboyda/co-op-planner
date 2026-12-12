from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi import HTTPException

from app.database import Base, engine
from app.models.person import Person

from sqlalchemy.orm import Session
from fastapi import Depends

from app.database import SessionLocal
from app.schemas import PersonCreate, PersonResponse



app = FastAPI(title="Co-op Planner API")

Base.metadata.create_all(bind=engine)

# Allow our React development server to communicate with the API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"message": "Co-op Planner API is running!"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/people", response_model=list[PersonResponse])
def get_people(db: Session = Depends(get_db)):
    return db.query(Person).all()

@app.post("/people", response_model=PersonResponse)
def create_person(
    person: PersonCreate,
    db: Session = Depends(get_db),
):
    new_person = Person(
        name=person.name,
        emoji=person.emoji,
        character=person.character,
    )

    db.add(new_person)
    db.commit()
    db.refresh(new_person)

    return new_person

@app.put("/people/{person_id}", response_model=PersonResponse)
def update_person(
    person_id: int,
    person: PersonCreate,
    db: Session = Depends(get_db),
):
    existing_person = db.query(Person).filter(
        Person.id == person_id
    ).first()

    if existing_person is None:
        raise HTTPException(
            status_code=404,
            detail="Person not found",
        )

    existing_person.name = person.name
    existing_person.emoji = person.emoji
    existing_person.character = person.character

    db.commit()
    db.refresh(existing_person)

    return existing_person


@app.delete("/people/{person_id}")
def delete_person(
    person_id: int,
    db: Session = Depends(get_db),
):
    existing_person = db.query(Person).filter(
        Person.id == person_id
    ).first()

    if existing_person is None:
        raise HTTPException(
            status_code=404,
            detail="Person not found",
        )

    db.delete(existing_person)
    db.commit()

    return {"message": "Person deleted successfully"}
