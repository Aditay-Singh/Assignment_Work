# Learn with Jiji – Backend

**VeidaLabs Software Developer Hiring Assignment**

## Overview

This project is a backend service for **Learn with Jiji**, an AI-powered learning companion.

https://github.com/user-attachments/assets/6f5aaffc-b791-4182-b7f2-18a435892e5f


The backend handles user queries, fetches relevant learning resources (PPTs and videos), and returns a structured response consumable by a frontend application.



## Tech Stack

- **Node.js**
- **Express.js**
- **Supabase**
  - Database
  - Auth
  - Storage
  - Row Level Security (RLS)

## Project Structure
```
learn-with-jiji-backend/
│
├── src/
│   ├── config/
│   ├── middleware/
│   ├── controllers/
│   ├── services/
│   ├── routes/
│   ├── utils/
│   └── app.js
│
├── supabase/
│   ├── schema.sql
│   ├── rls-policies.sql
│   └── seed-data.sql
│
├── uploads/
│   ├── sample.pptx
│   └── sample-video.mp4
│
├── server.js
├── package.json
├── .env.example
└── README.md
```

## How to Run the Project

### 1️⃣ Clone the repository
```bash
git clone https://github.com/Aditay-Singh/Assignment_Wor
cd learn-with-jiji-backend
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Setup environment variables

Create a `.env` file using `.env.example`:
```env
PORT=5000
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4️⃣ Setup Supabase

- Run `schema.sql` in Supabase SQL editor
- Run `rls-policies.sql`
- Run `seed-data.sql`
- Create a storage bucket (example: `learning-resources`)
- Upload files from the `uploads/` folder

### 5️⃣ Start the server
```bash
npm start
```

Server will run on: **http://localhost:5000**

## API Endpoint

### `POST /api/ask-jiji`

**Request Headers**
```json
{
  "x-user-id": "uuid-of-user"
}
```

**Request Body**
```json
{
  "query": "Explain RAG"
}
```

**Response**
```json
{
  "success": true,
  "data": {
    "answer": "Here is a simple explanation for \"Explain RAG\"...",
    "resources": [
      {
        "type": "ppt",
        "title": "Introduction to RAG",
        "url": "https://supabase-url/storage/v1/object/public/learning-resources/sample.pptx"
      },
      {
        "type": "video",
        "title": "RAG Explained Video",
        "url": "https://supabase-url/storage/v1/object/public/learning-resources/sample-video.mp4"
      }
    ]
  }
}
```

## Authentication (Mocked)

Authentication is mocked using a request header: `x-user-id`

- This represents a logged-in Supabase user
- This approach is allowed as per the assignment instructions

## Row Level Security (RLS)

RLS is enabled on all tables.

**Policies implemented:**

- **Profiles**
  - Users can read and insert only their own profile

- **Queries**
  - Users can read and insert only their own queries

- **Resources**
  - Publicly readable (learning content)

This ensures:
- ✅ User data isolation
- ✅ Basic security best practices
- ✅ Correct Supabase usage

## Database Tables

- **profiles** – stores user profile information
- **queries** – stores user search queries
- **resources** – stores learning content metadata (PPT / Video)

Schema is defined in `supabase/schema.sql`.

## One Improvement With More Time

With more time, I would:

1. Add proper Supabase Auth middleware using JWT validation instead of mocked headers
2. Improve resource search using tags or categories instead of simple text matching
3. Add pagination and better error logging

## Notes

- ✅ No external internet content is used
- ✅ AI responses are mocked as allowed
- ✅ Focus is on backend fundamentals, Supabase integration, and API design

## Author
Name : Aditay Singh
Email: aditaysingheng@gmail.com


**Name:** Aditay Singh  
**Email:** aditaysingheng@gmail.com  
**Assignment:** VeidaLabs Software Developer Hiring Assignment
