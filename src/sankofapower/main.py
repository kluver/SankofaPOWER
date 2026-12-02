from typing import Annotated

from fastapi import Depends, FastAPI, status
from sqlalchemy import text
from sqlalchemy.orm import Session

from sankofapower.db import get_db
from sankofapower.models import User
from sankofapower.schemas import ProfileCreate, ProfileOut

app = FastAPI()

if not app.debug:
    # in production FastAPI will serve the front-end
    # in dev mode you run both seperately.
    app.frontend("/", directory="web/build/client")


@app.get("/api/")
def read_root():
    return {"Hello": "World"}


@app.get("/api/health")
def health(db: Annotated[Session, Depends(get_db)]):
    postgis = db.execute(text("SELECT postgis_lib_version()")).scalar_one()
    return {"status": "ok", "postgis": postgis}

@app.post(
    "/api/profiles",
    response_model=ProfileOut,
    status_code=status.HTTP_201_CREATED,
)
def create_profile(
    profile: ProfileCreate,
    db: Annotated[Session, Depends(get_db)],
):
    user = User(**profile.model_dump())
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

@app.get("/api/items/{item_id}")
def read_item(item_id: int, q: str | None = None):
    return {"item_id": item_id, "q": q}
