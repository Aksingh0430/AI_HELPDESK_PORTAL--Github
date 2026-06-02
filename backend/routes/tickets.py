from fastapi import APIRouter
from models.ticket import TicketCreate
from db import get_connection

router = APIRouter()

@router.post("/create")
def create_ticket(ticket: TicketCreate):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO TICKETS (
            ticket_id,
            user_id,
            title,
            description,
            category,
            priority,
            status
        )
        VALUES (
            ticket_seq.NEXTVAL,
            :1,
            :2,
            :3,
            :4,
            :5,
            'Open'
        )
    """, (
        ticket.user_id,
        ticket.title,
        ticket.description,
        ticket.category,
        ticket.priority
    ))

    conn.commit()

    cursor.close()
    conn.close()

    return {
        "message": "Ticket created successfully"
    }


@router.get("/my/{user_id}")
def get_my_tickets(user_id: int):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT
            ticket_id,
            title,
            category,
            priority,
            status
        FROM TICKETS
        WHERE user_id = :1
    """, (user_id,))

    tickets = cursor.fetchall()

    cursor.close()
    conn.close()

    return {"tickets": tickets}


@router.get("/{ticket_id}")
def get_ticket(ticket_id: int):

    try:

        conn = get_connection()
        cursor = conn.cursor()

        cursor.execute("""
            SELECT
                t.ticket_id,
                t.user_id,
                t.title,
                t.description,
                t.category,
                t.priority,
                t.status,
                u.name
            FROM TICKETS t
            LEFT JOIN USERS u
            ON t.assigned_to = u.user_id
            WHERE t.ticket_id = :1
            """, (ticket_id,))

        ticket = cursor.fetchone()

        if not ticket:
            cursor.close()
            conn.close()

            return {
                "message": "Ticket not found"
            }

        # Convert tuple to list
        ticket = list(ticket)

        # READ CLOB BEFORE CONNECTION CLOSES
        description = ""

        if ticket[3]:
            description = ticket[3].read()

        # Create clean JSON response
        ticket_data = {
            "ticket_id": ticket[0],
            "user_id": ticket[1],
            "title": ticket[2],
            "description": description,
            "category": ticket[4],
            "priority": ticket[5],
            "status": ticket[6],
            "assigned_to": ticket[7] if ticket[7] else "Not Assigned"
}

        cursor.close()
        conn.close()

        return {
            "ticket": ticket_data
        }

    except Exception as e:

        return {
            "message": "Failed to fetch ticket",
            "error": str(e)
        }

@router.get("/{ticket_id}/comments")
def get_ticket_comments(ticket_id: int):

    try:

        conn = get_connection()
        cursor = conn.cursor()

        cursor.execute("""
            SELECT
                c.comment_id,
                c.ticket_id,
                c.user_id,
                u.name,
                c.message,
                c.created_at
            FROM COMMENTS c
            JOIN USERS u
            ON c.user_id = u.user_id
            WHERE c.ticket_id = :1
            ORDER BY c.created_at DESC
        """, (ticket_id,))

        rows = cursor.fetchall()

        comments = []

        for row in rows:

            message = row[4]

            # Convert Oracle CLOB to string
            if message is not None:
                message = message.read()

            comments.append({
                "comment_id": row[0],
                "ticket_id": row[1],
                "user_id": row[2],
                "user_name": row[3],
                "message": message,
                "created_at": str(row[5])
            })

        cursor.close()
        conn.close()

        return {
            "comments": comments
        }

    except Exception as e:

        return {
            "message": "Failed to fetch comments",
            "error": str(e)
        }

@router.delete("/{ticket_id}")
def delete_ticket(ticket_id: int):
    try:
        conn = get_connection()
        cursor = conn.cursor()

        cursor.execute("""
            DELETE FROM COMMENTS
            WHERE ticket_id = :1
        """, (ticket_id,))

        cursor.execute("""
            DELETE FROM TICKETS
            WHERE ticket_id = :1
        """, (ticket_id,))

        conn.commit()

        cursor.close()
        conn.close()

        return {
            "message": "Ticket deleted successfully"
        }

    except Exception as e:
        return {
            "message": "Delete failed",
            "error": str(e)
        }