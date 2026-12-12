
from sqlalchemy import Column, Integer, String

from app.database import Base


class Person(Base):
    __tablename__ = "people"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    emoji = Column(String, nullable=False, default="👤")
    character = Column(String, nullable=False, default="")
