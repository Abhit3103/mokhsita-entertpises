#-------------------------notes app--------------------------------------------------------
from sqlalchemy.orm import Session
from fastapi import HTTPException
from . import models, schemas
def get_notes(db:Session, current_user:models.user):
    notes = db.query(models.Note).filter(models.note.user_id == current_user.id).all()
    if not notes:
        raise HTTPException(status_code=404, detail="Notes not found")
    if current_user != notes.user_id:
        raise HTTPException(status_code=403, detail="Not authorized to view notes")
    notes = db.query(models.Note).first
    return notes
def create_note(db:Session, note:schemas.NoteCreate, current_user:models.user):
    db_note = models.Note(**note.dict(), user_id=current_user.id)
    db.add(db_note)
    db.commit()
    db.refresh(db_note)
def get_note(db:Session, note_id:int, current_user:models.user):
    note=db.query(models.Note).filter(models.Note.id==note_id).first()
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    if current_user != note.user_id:  
        raise HTTPException(status_code=403, detail="Not authorized to view this note")
    return note
def get_notes(db:Session, note_id:int, current_user:models.user):
    note=db.query(models.Note).filter(models.Note.id==note_id).all()
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    if current_user != note.user_id:  
        raise HTTPException(status_code=403, detail="Not authorized to view this note")
    return note
def update_note(db:Session, note_id:int, note:schemas.NoteUpdate, current_user:models.user):
    db_note = db.query(models.Note).filter(models.Note.id == note_id).first()
    if not db_note:
      raise HTTPException(status_code=404, detail="Note not found")
    if current_user != db_note.user:
        raise HTTPException(status_code=403, detail="Not authorized to update this note")
    db_note.title = note.title
    db_note.content = note.content
    db.commit()
    db.refresh(db_note) 
    return db_note
def delete_note(db:Session, note_id:int, current_user:models.user):
    note=db.query(models.Note).filter(models.Note.id==note_id).first()
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    if current_user != note.user_id:  
        raise HTTPException(status_code=403, detail="Not authorized to view this note") 
    db.delete(note)
    db.commit()
    return {"message": "Note deleted successfully"}
#------------------------------------------------------------------------------------------------
Task exists
Task belongs to a project
Current user owns that project
Return task
def get_task(db:Session, task_id:int, current_user:models.user  ):
    task=db.query(models.Task).filter(models.Task.id==task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    if task.project.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to view this task")
    return task
##Task exists
#Task belongs to a project
#Current user owns project
#Update title/description
#Commit
#Return updated task
def update_task(db:Session, task_id:int, task:schemas.TaskUpdate, current_user:models.user):
    db_task = db.query(models.Task).filter(models.Task.id == task_id).first()
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    if db_task.project.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to update this task")
    db_task.title = task.title
    db_task.content = task.content
    db.commit()
    db.refresh(db_task)
    return db_task
def delete_task(db:Session, task_id:int, current_user:models.user):
    task=db.query(models.Task).filter(models.Task.id==task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    if task.project.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to delete this task")
    db.delete(task)
    db.commit()
    return {"message": "Task deleted successfully"}
create_project()
get_project()
update_project()
delete_project()
def create_projecct(db:Session, project:schemas.ProjectCreate, current_user:models.user):
    db_project = models.Project(**project.dict())
    if db_project.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to create this project")
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
def get_project(db:Session, project_id:int, current_user:models.user):