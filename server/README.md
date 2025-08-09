# Evnt App Server

This is the backend server for the Evnt App, a full-stack event management application.

## Features

- RESTful API for event management
- User authentication and authorization
- Event creation, updating, and deletion
- Event registration and attendance tracking
- User profiles and event history
- Comments and interaction on events

## Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Express Validator for input validation

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get token
- `GET /api/auth/me` - Get current user profile

### Users

- `GET /api/users/profile` - Get current user's profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/:id` - Get user by ID
- `GET /api/users/:id/events` - Get events created by a user

### Events

- `GET /api/events` - Get all events (with pagination and filtering)
- `GET /api/events/:id` - Get event by ID
- `POST /api/events` - Create a new event
- `PUT /api/events/:id` - Update an event
- `DELETE /api/events/:id` - Delete an event
- `POST /api/events/:id/register` - Register for an event
- `DELETE /api/events/:id/register` - Unregister from an event
- `POST /api/events/:id/comments` - Add a comment to an event
- `DELETE /api/events/:id/comments/:comment_id` - Delete a comment

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Installation

1. Clone the repository
2. Navigate to the server directory: `cd server`
3. Install dependencies: `npm install`
4. Create a `.env` file with the following variables:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRE=30d
   NODE_ENV=development
   ```
5. Start the server: `npm run dev`

## Development

- `npm run dev` - Start the server with nodemon for development
- `npm start` - Start the server for production