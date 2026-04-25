from __future__ import annotations

import os
from typing import Generator

from fastapi import Depends, FastAPI, HTTPException, Response, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy import Boolean, Integer, String, create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, sessionmaker

DATABASE_URL = os.getenv(
    'DATABASE_URL',
    'postgresql+psycopg://postgres:postgres@localhost:5432/advanced_vue_lab5'
)

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)


class Base(DeclarativeBase):
    pass


class TodoModel(Base):
    __tablename__ = 'todos'

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    completed: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)


class Todo(BaseModel):
    id: int
    title: str
    completed: bool


class TodoCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    completed: bool = False


class TodoUpdate(BaseModel):
    completed: bool


DEFAULT_TODOS = [
    {'title': '1', 'completed': True},
    {'title': '2', 'completed': False},
    {'title': '3', 'completed': False},
]

app = FastAPI(title='Advanced Vue Lab 5 API')
app.add_middleware(
    CORSMiddleware,
    allow_origins=['http://localhost:5173', 'http://127.0.0.1:5173'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)


def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def seed_defaults() -> None:
    with SessionLocal() as db:
        has_rows = db.scalar(select(TodoModel.id).limit(1))
        if has_rows is not None:
            return

        for todo in DEFAULT_TODOS:
            db.add(TodoModel(title=todo['title'], completed=todo['completed']))
        db.commit()


@app.on_event('startup')
def on_startup() -> None:
    Base.metadata.create_all(bind=engine)
    seed_defaults()


@app.get('/api/todos', response_model=list[Todo])
def get_todos(db: Session = Depends(get_db)) -> list[Todo]:
    items = db.scalars(select(TodoModel).order_by(TodoModel.id)).all()
    return [Todo(id=item.id, title=item.title, completed=item.completed) for item in items]


@app.post('/api/todos', response_model=Todo, status_code=status.HTTP_201_CREATED)
def create_todo(payload: TodoCreate, db: Session = Depends(get_db)) -> Todo:
    todo = TodoModel(title=payload.title.strip(), completed=payload.completed)
    db.add(todo)
    db.commit()
    db.refresh(todo)
    return Todo(id=todo.id, title=todo.title, completed=todo.completed)


@app.patch('/api/todos/{todo_id}', response_model=Todo)
def update_todo(todo_id: int, payload: TodoUpdate, db: Session = Depends(get_db)) -> Todo:
    todo = db.get(TodoModel, todo_id)

    if todo is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Задача не найдена.')

    todo.completed = payload.completed
    db.commit()
    db.refresh(todo)
    return Todo(id=todo.id, title=todo.title, completed=todo.completed)


@app.delete('/api/todos/{todo_id}', status_code=status.HTTP_204_NO_CONTENT)
def delete_todo(todo_id: int, db: Session = Depends(get_db)) -> Response:
    todo = db.get(TodoModel, todo_id)

    if todo is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Задача не найдена.')

    db.delete(todo)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@app.get('/api/health')
def healthcheck() -> dict[str, str]:
    return {'status': 'ok'}
