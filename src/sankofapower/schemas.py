from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class ProfileCreate(BaseModel):
    """What the browser is allowed to send when creating a profile."""

    name: str = Field(min_length=1, max_length=100)
    description: str | None = None
    cross_sections: str | None = None
    skills: list[str] = []
    attributes: list[str] = []
    contact: str | None = Field(default=None, max_length=255)
    notification: str | None = Field(default=None, max_length=255)
    # None means the person chose "None": not visible by distance.
    radius_miles: float | None = Field(default=1.0, gt=0, le=100)


class ProfileOut(BaseModel):
    """What the API sends back after saving."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    description: str | None
    cross_sections: str | None
    skills: list[str]
    attributes: list[str]
    contact: str | None
    notification: str | None
    radius_miles: float | None
    created_at: datetime