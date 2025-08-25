# 📚 Book Directory CRUD API

A Node.js RESTful API for managing a book directory using Express.js and MongoDB. This project showcases a clean, modular structure with full CRUD functionality (Create, Read, Update, Delete).

## 🚀 Features

- Full CRUD Functionality: Create, read, update, and delete books in the database.
- Modular Architecture: Organized using a clear MVC (Model-View-Controller) pattern for scalability and maintainability.
- Environment-Based Configuration: Uses a .env file for secure management of sensitive data like the database connection string.
- RESTful API Design: Follows standard REST principles for predictable and easy-to-use endpoints.

## 🗂 Project Structure

```
book-directory/
├── server.js                 # Entry point
├── config/
│   └── db.js                # MongoDB connection setup
├── models/
│   └── Book.js              # Mongoose schema for books
├── controllers/
│   └── bookController.js    # Handles all CRUD logic
├── routes/
│   └── bookRoutes.js        # Defines API endpoints
├── .env                     # Environment variables
└── package.json
```

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm (Node Package Manager)
- MongoDB (either locally or a cloud service like MongoDB Atlas)

### Installation

Clone the repository:

```bash
git clone https://github.com/your-username/book-directory.git
cd book-directory
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file in the root directory and add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
```

Start the server:

```bash
npm start
```

The server will run on `http://localhost:5000`.

## 🔗 API Endpoints

All endpoints are prefixed with `/api/books`. You can use a tool like Postman, Insomnia, or curl to test the API.

### 1. Get All Books

Retrieves a list of all books from the database.

**Endpoint:** `GET /api/books`

**Response:**

```json
[
  {
    "_id": "64f1a3b5c9e7f12d34567890",
    "title": "1984",
    "author": "George Orwell",
    "publishedYear": 1949,
    "genre": "Dystopian"
  }
]
```

### 2. Add a New Book

Creates a new book entry in the database.

**Endpoint:** `POST /api/books`

**Request Body:**

```json
{
  "title": "Animal Farm",
  "author": "George Orwell",
  "publishedYear": 1945,
  "genre": "Political Fiction"
}
```

**Response:** The newly created book object.

### 3. Update a Book

Updates an existing book by its unique ID.

**Endpoint:** `PUT /api/books/:id`

**Path Parameter:** `:id` - The MongoDB `_id` of the book to update.

**Request Body:**

```json
{
  "title": "Animal Farm",
  "author": "George Orwell",
  "publishedYear": 1945,
  "genre": "Political Fiction"
}
```

**Response:** The updated book object.

### 4. Delete a Book

Removes a book from the database by its unique ID.

**Endpoint:** `DELETE /api/books/:id`

**Path Parameter:** `:id` - The MongoDB `_id` of the book to delete.

**Response:** 200 OK status with a confirmation message.

## 👨‍💻 Author

**Mohith Nakka**  
Computer Science Engineering Student

- **GitHub:** https://github.com/mohith1976
- **LinkedIn:** https://www.linkedin.com/in/mohith-nakka/
