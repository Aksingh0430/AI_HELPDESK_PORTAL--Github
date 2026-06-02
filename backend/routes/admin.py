from fastapi import APIRouter
from db import get_connection
from models.ticket import TicketAssign, CommentCreate

router = APIRouter()


@router.get("/tickets")
def get_all_tickets():

    try:

        conn = get_connection()

        cursor = conn.cursor()

        cursor.execute("""
            SELECT
                t.ticket_id,
                t.title,
                t.category,
                t.priority,
                t.status,

                assigned_user.name AS assigned_to,

                created_user.name AS created_by

            FROM TICKETS t

            JOIN USERS created_user
            ON t.user_id = created_user.user_id

            LEFT JOIN USERS assigned_user
            ON t.assigned_to = assigned_user.user_id

            ORDER BY t.ticket_id DESC
        """)

        rows = cursor.fetchall()

        tickets = []

        for row in rows:

            tickets.append({
                "ticket_id": row[0],
                "title": row[1],
                "category": row[2],
                "priority": row[3],
                "status": row[4],
                "assigned_to": row[5] if row[5] else "Not Assigned",
                "created_by": row[6]
            })

        cursor.close()

        conn.close()

        return {
            "tickets": tickets
        }

    except Exception as e:

        return {
            "message": "Failed to fetch tickets",
            "error": str(e)
        }

@router.get("/team-members")
def get_team_members():

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT
            user_id,
            name,
            role,
            department
        FROM USERS
        WHERE role IN ('admin', 'support')
    """)

    rows = cursor.fetchall()

    members = []

    for row in rows:

        members.append({
            "user_id": row[0],
            "name": row[1],
            "role": row[2],
            "department": row[3]
        })

    cursor.close()
    conn.close()

    return {
        "members": members
    }

@router.put("/tickets/{ticket_id}/status")
def update_ticket_status(ticket_id: int, status: str):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE TICKETS
        SET status = :1,
            updated_at = CURRENT_TIMESTAMP
        WHERE ticket_id = :2
    """, (status, ticket_id))

    conn.commit()

    cursor.close()
    conn.close()

    return {"message": "Ticket status updated successfully"}


@router.put("/tickets/{ticket_id}/assign")
def assign_ticket(ticket_id: int, assign_data: TicketAssign):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE TICKETS
        SET assigned_to = :1,
            updated_at = CURRENT_TIMESTAMP
        WHERE ticket_id = :2
    """, (assign_data.assigned_to, ticket_id))

    conn.commit()

    cursor.close()
    conn.close()

    return {"message": "Ticket assigned successfully"}


@router.post("/comments")
def add_comment(comment: CommentCreate):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO COMMENTS (
            comment_id,
            ticket_id,
            user_id,
            message
        )
        VALUES (
            comment_seq.NEXTVAL,
            :1,
            :2,
            :3
        )
    """, (
        comment.ticket_id,
        comment.user_id,
        comment.message
    ))

    conn.commit()

    cursor.close()
    conn.close()

    return {"message": "Comment added successfully"}


@router.get("/stats")
def get_stats():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT COUNT(*) FROM TICKETS")
    total_tickets = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM TICKETS WHERE status = 'Open'")
    open_tickets = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM TICKETS WHERE status = 'Resolved'")
    resolved_tickets = cursor.fetchone()[0]

    cursor.close()
    conn.close()

    return {
        "total_tickets": total_tickets,
        "open_tickets": open_tickets,
        "resolved_tickets": resolved_tickets
    }