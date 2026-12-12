from pydantic import BaseModel


class PersonCreate(BaseModel):
    name: str
    emoji: str = "👤"
    character: str = ""


class PersonResponse(BaseModel):
    id: int
    name: str
    emoji: str
    character: str

    model_config = {"from_attributes": True}
