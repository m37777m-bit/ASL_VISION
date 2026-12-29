# ASL Learning Platform

An interactive American Sign Language (ASL) learning platform designed to help individuals learn, practice, and track their ASL progress. The platform aims to make ASL education more accessible by combining structured lessons, a searchable sign library, interactive exercises, and video-based practice.

Our goal is to create a learning environment where students can continue practicing outside the classroom and receive tools to support independent learning.

---

## Project Overview

Learning a language requires consistent practice. However, ASL students may have limited opportunities to practice with instructors or receive feedback outside class.

This project aims to address that challenge by developing a digital platform that supports ASL learning through:

- A searchable library of ASL signs.
- Structured lessons and learning paths.
- Interactive vocabulary and comprehension exercises.
- Webcam-based signing practice.
- Video comparison between student recordings and reference demonstrations.
- Progress tracking and personalized learning activities.

The long-term vision is to expand the platform to support instructors, classrooms, and schools.

## Project Goals

1. Make ASL learning resources accessible in one platform.
2. Encourage consistent practice outside the classroom.
3. Provide opportunities for students to record and review their signing.
4. Help learners identify areas where they need more practice.
5. Give instructors tools to support students beyond class time.
6. Explore responsible uses of computer vision and AI to support ASL education.

## Core Features

### 1. ASL Sign Library

A searchable collection of ASL signs and demonstrations.

Planned functionality:

- Search for signs by name or category.
- Watch reference demonstration videos.
- View descriptions of handshape, movement, and orientation.
- Organize vocabulary by topic.
- Save signs for

# User Stories (MVP)

## Homepage & accounts
- As a new visitor, I want to see what the app does on the homepage so that I know if it's for me.
  - Done when: the homepage explains the app and links to the dictionary and sign-up.
- As a learner, I want to create an account so that my progress is saved.
  - Done when: I can sign up with email and password and land on my dashboard.
- As a learner, I want to log in and out so that my account stays private.
  - Done when: logging out hides my dashboard, and logging back in shows it again.

## Dictionary
- As a learner, I want to search for a sign by word so that I can learn how to sign it.
  - Done when: searching "hello" shows the HELLO video.
- As a learner, I want to browse signs by topic so that I can study related words together.
  - Done when: choosing "Greetings & courtesy" shows only those signs.
- As a learner, I want to suggest a missing word so that the dictionary grows.
  - Done when: my suggestion is saved in the database.

## Practice
- As a learner, I want to record myself signing so that I can check my form.
  - Done when: I can record, replay, and delete a practice video.
- As a learner, I want to watch my recording next to the demo so that I can spot differences.
  - Done when: both videos play side by side.

## Backend setup on Windows

From the repository root, run:

```powershell
cd backend
Copy-Item .env.example .env
notepad .env
```

Set `DB_PASSWORD` to the shared development database credential and save the file.
Get the credential privately from the project owner. Keep `.env` local.

Then install the dependencies and start FastAPI:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn main:app --reload
```

Open [the database health check](http://127.0.0.1:8000/health/db).
It should return `{"database":"postgres"}`. Then open
[the signs endpoint](http://127.0.0.1:8000/signs) to see `HELLO` and any signs
added by teammates.

To add a sign, open the shared Supabase project and go to
**Table Editor > public > signs**. Fill in the label, video source URL,
creator credit, and license URL. Refresh `/signs` to verify the new row.

`signs_setup.sql` is for initializing a separate database. The shared
Supabase database already has the `signs` table and the `HELLO` row.

## Backend setup on macOS

From the cloned repository, open Terminal and run:

```bash
git fetch origin
git switch setup/backend-db
cd backend
cp -n .env.example .env
nano .env
```

Set `DB_PASSWORD` to the shared development database credential.
In Nano, press **Ctrl+O**, **Enter**, then **Ctrl+X** to save and exit.
Keep `.env` local.

From the `backend` folder, install the dependencies and start FastAPI:

```bash
python3 -m venv .venv
./.venv/bin/python -m pip install -r requirements.txt
./.venv/bin/python -m uvicorn main:app --reload
```

Open [the database health check](http://127.0.0.1:8000/health/db) and confirm it
returns `{"database":"postgres"}`. Then open
[the signs endpoint](http://127.0.0.1:8000/signs) and confirm `HELLO` is present.
