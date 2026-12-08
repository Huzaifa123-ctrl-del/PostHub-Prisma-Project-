# PostHub - Blog API with Prisma + Express + PostgreSQL

A complete REST API for a Blog / Social App built with **Node.js, Express, Prisma ORM and PostgreSQL**.

Users can register, create posts, comment on posts, search, filter and paginate data. Built for learning Prisma + Backend concepts with clean controllers and validation.

## ✨ Features

- **User APIs** - Create, Get All, Get Single, Update, Delete User
- **Post APIs** - Create, Get All, Get Single, Update, Delete Post
- **Comment APIs** - Create, Get All, Get Single, Delete Comment
- **Pagination** - `?page=1&limit=10` with `skip = (page - 1) * limit`
- **Searching** - Search posts by title / description
- **Filtering** - Filter posts by `user_id`, date, etc.
- **Form Validation** - Required fields, email format, password validation
- **Relations** - User -> Posts -> Comments with `onDelete: Cascade`
- **Prisma Client** - Type-safe database queries

## 🛠️ Tech Stack

- Node.js + Express.js
- Prisma ORM (v6.8.2)
- PostgreSQL
- dotenv, nodemon

## 🗄️ Database Models

**User:** id, name, email (unique), password, created_at
**Post:** id, user_id, title, desc, comment_count, created_at
**Comment:** id, post_id, user_id, comment, created_at

## 🚀 How To Run

```bash
# 1. Clone repo
git clone https://github.com/your-username/posthub.git
cd posthub

# 2. Install dependencies
npm install

# 3. Setup .env
DATABASE_URL="postgresql://user:password@localhost:5432/posthub"

# 4. Prisma setup
npx prisma generate
npx prisma migrate dev

# 5. Run server
npm run server
# Server will run on http://localhost:3000
```

## 🔌 API Endpoints

### Users
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/api/user` | Create new user |
| GET | `/api/user` | Get all users |
| GET | `/api/user/:id` | Get single user |
| PUT | `/api/user/:id` | Update user |
| DELETE | `/api/user/:id` | Delete user |

### Posts
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/api/post` | Create new post |
| GET | `/api/post?page=1&limit=10` | Get all posts with pagination |
| GET | `/api/post/search?query=hello` | Search posts |
| GET | `/api/post/:postId` | Get single post |
| DELETE | `/api/post/:id` | Delete post |

### Comments
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/api/comment` | Add comment on a post |
| GET | `/api/comment` | Get all comments |
| GET | `/api/comment/:id` | Get single comment |
| DELETE | `/api/comment/:id` | Delete comment |

## 📝 Example - Pagination

```
GET /api/post?page=2&limit=10
```

Response:
```json
{
  "totalPosts": 95,
  "totalPages": 10,
  "currentPage": 2,
  "posts": [...]
}
```

## 👨‍💻 Author

Built for learning Backend + Prisma concepts.
