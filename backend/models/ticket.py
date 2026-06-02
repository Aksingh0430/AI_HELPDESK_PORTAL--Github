from pydantic import BaseModel

class TicketCreate(BaseModel):
    user_id: int
    title: str
    description: str
    category: str
    priority: str

class TicketAssign(BaseModel):
    assigned_to: int

class CommentCreate(BaseModel):
    ticket_id: int
    user_id: int
    message: str