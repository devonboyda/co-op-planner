# Co-op Planner

A full-stack scheduling application built with React, TypeScript, FastAPI, and SQLite. Co-op Planner helps organize weekly classes by managing participants, assigning leaders and assistants, and identifying scheduling conflicts.

![Co-op Planner Preview](public/images/coop-planner-preview.png)

## Features

- **People Management:** Add, edit, and delete participants.
- **Drag-and-Drop Scheduling:** Assign participants to class leader and assistant positions.
- **Weekly Schedule:** Organize classes across Monday through Friday.
- **Conflict Detection:** Identify participants assigned to overlapping classes.
- **Class Management:** Create, edit, and delete scheduled classes.
- **Character Selection:** Give participants distinct visual representations.
- **Persistent People Data:** Store participant information in a SQLite database through the backend API.

## Technology Stack

**Frontend**
- React
- TypeScript
- Vite
- Axios
- CSS

**Backend**
- Python
- FastAPI
- SQLAlchemy
- Pydantic
- SQLite

## Application Architecture

The application uses a separate frontend and backend.

- **React frontend:** Handles the user interface, scheduling, drag-and-drop interactions, and client-side state.
- **FastAPI backend:** Provides REST API endpoints for participant management.
- **SQLite database:** Stores participant records, accessed through SQLAlchemy.

The frontend communicates with the backend using Axios over HTTP.

## Getting Started

### Prerequisites

- Node.js and npm
- Python 3.10 or later

### 1. Clone the Repository

```bash
git clone https://github.com/devonboyda/co-op-planner.git
cd co-op-planner
```

### 2. Set Up the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create and activate a Python virtual environment:

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI development server:

```bash
uvicorn app.main:app --reload
```

The API will be available at:

`http://127.0.0.1:8000`

API documentation is available at:

`http://127.0.0.1:8000/docs`

### 3. Initialize Sample People

After starting the backend for the first time, open another terminal in the `backend` directory, activate the virtual environment, and run:

```bash
python seed_people.py
```

This populates the database with the initial sample participants. The seed script skips records whose IDs already exist.

### 4. Set Up the Frontend

Open another terminal in the project root and install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the application at:

`http://localhost:5173`

## Current Limitations

- Class schedules and participant assignments are currently maintained in frontend state and are not persisted to the database.
- Participant records are persisted in SQLite.
- The API URL is currently configured for local development.

## Future Improvements

- Persist classes and assignments in the database.
- Support schedule loading and saving.
- Make the backend API URL configurable for different environments.
- Expand scheduling and conflict-management capabilities.

## License

No license has been assigned to this project.
