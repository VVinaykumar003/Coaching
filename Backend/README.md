# Coaching Website Backend

This repository contains the backend service for the Coaching Website application. It is a Node.js and Express-based REST API that manages admin authentication, testimonials, courses, and blog posts.

## Project Overview

The backend provides the API endpoints used by the frontend to:
- authenticate admin users
- create and read testimonial entries
- manage courses with thumbnails
- manage blog posts with cover images
- expose data for display on the coaching website

## Technology Stack

- Node.js
- Express.js
- MongoDB (via Mongoose)
- JSON Web Tokens (JWT) for authentication
- bcrypt for password hashing
- Cloudinary for image uploads
- Multer for file handling
- dotenv for environment configuration

## Folder Structure

```
Backend/
  package.json
  server.js
  README.md
  src/
    app.js
    config/
      cloudinary.js
      multer.js
    controllers/
      admin.controller.js
      blog.controller.js
      course.controller.js
      testimonial.controller.js
    db/
      db.js
    middlewares/
      auth.middleware.js
    models/
      admin.model.js
      blog.model.js
      course.model.js
      testimonial.model.js
    routes/
      admin.route.js
      blog.routes.js
      course.route.js
      testimonial.route.js
    utils/
      defaultAdmin.js
```

## Installation

1. Open a terminal in the `Backend` folder.
2. Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the `Backend` folder with the following values:

```env
PORT=5000
MONGO_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-jwt-secret>
CLOUD_NAME=<your-cloudinary-cloud-name>
API_KEY=<your-cloudinary-api-key>
API_SECRET=<your-cloudinary-api-secret>
ADMINID=<default-admin-email>
PASSWORD=<default-admin-password>
```

Replace the placeholders with your own values. The `ADMINID` and `PASSWORD` are used to create a default admin user on database connection

## Running the Server

Start the server in development mode:

```bash
npm run dev
```

By default, the app listens on the port defined in `PORT`.

## API Routes

The backend exposes these main routes:

### Admin
- `POST /api/admin/admin-login` - authenticate an admin user (body: {adminId, password})
- `POST /api/admin/update-password` - update the admin password (requires JWT auth, body: {newPassword})

### Testimonials
- `POST /api/testimonials/add-testimonial` - create a new testimonial (multipart/form-data: name, message, rating, image[optional])
- `DELETE /api/testimonials/delete-testimonial/:id` - delete a testimonial by ID
- `PATCH /api/testimonials/update-testimonial/:id` - update a testimonial by ID
- `DELETE /api/testimonials/delete-testimonial/:id` - delete a testimonial by ID
- `PATCH /api/testimonials/update-testimonial/:id` - update a testimonial by ID (body: updated fields)

### Courses
- `POST /api/course/add-course` - create a new course (requires JWT auth, multipart/form-data: courseName, description, category, redirectLink, thumbnail)
- `GET /api/course/get-all-courses` - retrieve all courses
- `DELETE /api/course/delete-course/:id` - delete a course by ID (requires JWT auth)
- `PATCH /api/course/update-course/:id` - update a course by ID (requires JWT auth, body: updated fields)

### Blogs
- `POST /api/blog/add-blog` - create a new blog post (requires JWT auth, multipart/form-data: title, content, coverImage[optional])
- `GET /api/blog/get-all-blogs` - retrieve all blog posts
- `DELETE /api/blog/delete-blog/:id` - delete a blog by ID (requires JWT auth)
- `PATCH /api/blog/update-blog/:id` - update a blog by ID (requires JWT auth, body: updated fields)

### Notes
- Routes marked with (requires JWT auth) need an `Authorization: Bearer <token>` header.
- File upload routes use `multipart/form-data`.
- There is no admin registration endpoint; a default admin is created on database connection using `ADMINID` and `PASSWORD` env vars.

## Notes

- The backend uses `src/app.js` to configure the Express app and connect to MongoDB.
- The `server.js` file starts the app with `nodemon` in development.
- Authentication is enforced using JWT middleware in `src/middlewares/auth.middleware.js`.

## Recommended Improvements

- Add a test suite and API documentation
- Add validation for request payloads
- Add proper error handling and responses
- Secure admin registration and login flows
