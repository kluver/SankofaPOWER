from datetime import datetime

from geoalchemy2 import Geography
from sqlalchemy import ARRAY, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column

from sankofapower.db import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    auth0_sub: Mapped[str | None] = mapped_column(String(255), unique=True)

    name: Mapped[str] = mapped_column(String(100))
    description: Mapped[str | None] = mapped_column(Text)
    cross_sections: Mapped[str | None] = mapped_column(Text)
    skills: Mapped[list[str]] = mapped_column(ARRAY(String), default=list)
    attributes: Mapped[list[str]] = mapped_column(ARRAY(String), default=list)
    contact: Mapped[str | None] = mapped_column(String(255))
    notification: Mapped[str | None] = mapped_column(String(255))
    radius_miles: Mapped[float | None] = mapped_column(default=1.0)

    location = mapped_column(Geography("POINT", srid=4326), nullable=True)

    created_at: Mapped[datetime] = mapped_column(server_default=func.now())