# 🎯 HR Candidate Management System

A full-stack web application for managing HR candidates built with React.js and FastAPI.

## 📋 Features

- ➕ **Add New Candidates** - Complete candidate information form
- 👀 **View All Candidates** - Clean grid display with candidate details
- ✏️ **Edit Candidates** - Update any candidate information
- 🗑️ **Delete Candidates** - Remove candidates with confirmation
- 📊 **Status Tracking** - HR pipeline status management
  - Applied
  - Phone Screen
  - Technical Interview
  - Final Interview
  - Hired
  - Rejected

## 🛠️ Tech Stack

### Frontend
- **React.js** - User interface
- **Axios** - HTTP client for API calls
- **CSS3** - Styling and responsive design

### Backend
- **FastAPI** - Python web framework
- **SQLite** - Database
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Python (v3.7 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
git clone https://github.com/ghousemohiddinshaik/hr-project-1.git
cd hr-project-1

text

2. **Setup Backend**
cd backend
python -m venv venv

On Windows
venv\Scripts\activate

On macOS/Linux
source venv/bin/activate

pip install -r requirements.txt

text

3. **Setup Frontend**
cd frontend
npm install

text

### Running the Application

1. **Start the Backend Server**
cd backend

Make sure virtual environment is activated
uvicorn main:app --reload --host 0.0.0.0 --port 8000

text

2. **Start the Frontend Development Server**
cd frontend
npm start

text

3. **Access the Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

## 📁 Project Structure

hr-candidate-management/
├── frontend/
│ ├── src/
│ │ ├── App.js # Main React component
│ │ ├── App.css # Application styles
│ │ └── index.js # React entry point
│ ├── public/
│ └── package.json
├── backend/
│ ├── main.py # FastAPI application
│ ├── candidates.db # SQLite database (auto-generated)
│ └── requirements.txt # Python dependencies
├── .gitignore
└── README.md

text

## 🔗 API Endpoints

- `GET /api/candidates` - Get all candidates
- `POST /api/candidates` - Add new candidate
- `PUT /api/candidates/{id}` - Update candidate
- `DELETE /api/candidates/{id}` - Delete candidate

## 📊 Database Schema

CREATE TABLE candidates (
id INTEGER PRIMARY KEY AUTOINCREMENT,
name TEXT NOT NULL,
email TEXT NOT NULL,
phone_number TEXT,
current_status TEXT NOT NULL,
resume_link TEXT
);

text

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🏆 Assignment Details

- **Course:** Spartans 4.0
- **Assignment:** Assignment 1 - Candidate Management
- **Developer:** Mohiddin ghouse
- **Date:** September 2025

## 🔧 Troubleshooting

### Common Issues

1. **Backend not starting**: Make sure virtual environment is activated and all dependencies are installed
2. **Frontend can't connect to backend**: Verify backend is running on port 8000
3. **Database errors**: Delete `candidates.db` file and restart backend to recreate database

# start "venv\Scripts\Activate.ps1" "python main.py"
# "npm start"