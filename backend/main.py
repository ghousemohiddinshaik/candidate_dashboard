from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import sqlite3
import os

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Candidate data model
class Candidate(BaseModel):
    name: str
    email: str
    phone_number: Optional[str] = ""
    current_status: str
    resume_link: Optional[str] = ""

# Database setup
def init_db():
    try:
        conn = sqlite3.connect('candidates.db')
        cursor = conn.cursor()
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS candidates (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                phone_number TEXT,
                current_status TEXT NOT NULL,
                resume_link TEXT
            )
        ''')
        conn.commit()
        conn.close()
        print("✅ Database ready!")
    except Exception as e:
        print(f"❌ Database setup error: {e}")

# Initialize database
init_db()

# Root endpoint
@app.get("/")
async def root():
    return {"message": "HR Management System API"}

# Get all candidates
@app.get("/api/candidates")
async def get_candidates():
    try:
        conn = sqlite3.connect('candidates.db')
        cursor = conn.cursor()
        cursor.execute("SELECT id, name, email, phone_number, current_status, resume_link FROM candidates")
        candidates = cursor.fetchall()
        conn.close()
        
        result = []
        for candidate in candidates:
            result.append({
                "id": candidate[0],
                "name": candidate[1],
                "email": candidate[2],
                "phone_number": candidate[3] or "",
                "current_status": candidate[4],
                "resume_link": candidate[5] or ""
            })
        
        print(f"✅ Returning {len(result)} candidates")
        return result
    except Exception as e:
        print(f"❌ Error fetching candidates: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Add new candidate
@app.post("/api/candidates")
async def create_candidate(candidate: Candidate):
    try:
        conn = sqlite3.connect('candidates.db')
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO candidates (name, email, phone_number, current_status, resume_link)
            VALUES (?, ?, ?, ?, ?)
        ''', (candidate.name, candidate.email, candidate.phone_number, candidate.current_status, candidate.resume_link))
        
        candidate_id = cursor.lastrowid
        conn.commit()
        conn.close()
        
        print(f"✅ Created candidate with ID: {candidate_id}")
        
        return {
            "message": "Candidate added successfully",
            "id": candidate_id
        }
    except Exception as e:
        print(f"❌ Error adding candidate: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# UPDATE CANDIDATE
@app.put("/api/candidates/{candidate_id}")
async def update_candidate(candidate_id: int, candidate: Candidate):
    try:
        print(f"✏️ Attempting to update candidate with ID: {candidate_id}")
        
        conn = sqlite3.connect('candidates.db')
        cursor = conn.cursor()
        
        # First check if candidate exists
        cursor.execute("SELECT id FROM candidates WHERE id = ?", (candidate_id,))
        existing_candidate = cursor.fetchone()
        
        if not existing_candidate:
            print(f"❌ Candidate {candidate_id} not found in database")
            raise HTTPException(status_code=404, detail=f"Candidate with ID {candidate_id} not found")
        
        # Update the candidate
        cursor.execute('''
            UPDATE candidates 
            SET name = ?, email = ?, phone_number = ?, current_status = ?, resume_link = ?
            WHERE id = ?
        ''', (candidate.name, candidate.email, candidate.phone_number, candidate.current_status, candidate.resume_link, candidate_id))
        
        conn.commit()
        conn.close()
        
        print(f"✅ Successfully updated candidate {candidate_id}")
        
        return {
            "message": f"Candidate {candidate_id} updated successfully",
            "id": candidate_id
        }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"❌ Error updating candidate: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# DELETE CANDIDATE
@app.delete("/api/candidates/{candidate_id}")
async def delete_candidate(candidate_id: int):
    try:
        print(f"🗑️ Attempting to delete candidate with ID: {candidate_id}")
        
        conn = sqlite3.connect('candidates.db')
        cursor = conn.cursor()
        
        # First check if candidate exists
        cursor.execute("SELECT id FROM candidates WHERE id = ?", (candidate_id,))
        candidate = cursor.fetchone()
        
        if not candidate:
            print(f"❌ Candidate {candidate_id} not found in database")
            raise HTTPException(status_code=404, detail=f"Candidate with ID {candidate_id} not found")
        
        # Delete the candidate
        cursor.execute("DELETE FROM candidates WHERE id = ?", (candidate_id,))
        conn.commit()
        conn.close()
        
        print(f"✅ Successfully deleted candidate {candidate_id}")
        
        return {"message": f"Candidate {candidate_id} deleted successfully"}
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"❌ Error deleting candidate: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Debug endpoint
@app.get("/debug")
async def debug():
    return {
        "message": "HR API is working!", 
        "endpoints": [
            "GET /api/candidates", 
            "POST /api/candidates", 
            "PUT /api/candidates/{id}",
            "DELETE /api/candidates/{id}"
        ]
    }
