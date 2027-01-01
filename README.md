# WanderLust

WanderLust is a full-stack travel listing web application built with Node.js, Express, MongoDB, and EJS. Users can explore travel listings, create and manage their own listings, upload listing images, and share reviews.

## Features

- Browse all travel listings and view individual listing details.
- User sign-up, login, and logout with Passport local authentication.
- Create, edit, and delete listings (listing owners can manage their own listings).
- Upload listing images using Multer and Cloudinary.
- Add reviews to listings and delete your own reviews.
- Server-side validation with Joi.
- Session management with MongoDB-backed sessions.
- Flash messages and centralized error handling.

## Tech Stack

- **Backend:** Node.js, Express.js
- **Frontend:** EJS, ejs-mate, HTML, CSS, JavaScript
- **Database:** MongoDB, Mongoose
- **Authentication:** Passport.js, passport-local, passport-local-mongoose
- **Image Uploads:** Multer, Cloudinary, multer-storage-cloudinary
- **Validation & Utilities:** Joi, express-session, connect-mongo, connect-flash, method-override, dotenv

## Getting Started

### Prerequisites

- Node.js (version 22.11.0 or later)
- MongoDB Atlas database
- Cloudinary account (for listing image uploads)

### 1. Clone the repository

```bash
git clone https://github.com/hritikdubey96/WanderLust.git
cd WanderLust
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root and add the following values:

```env
ATLASDB_URL=your_mongodb_atlas_connection_string
SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
```

Replace the placeholder values with your own credentials. Keep the `.env` file private; do not commit secrets to Git.

### 4. Run the application

Start the development server with:

```bash
npm run dev
```

Or run it in standard mode:

```bash
npm start
```

The server uses port **8080** by default. If the `PORT` environment variable is set, it uses that port instead. Open [http://localhost:8080](http://localhost:8080) in your browser.

## Project Structure

```text
WanderLust/
├── controllers/    # Request handling and application logic
├── init/           # Initialization and seed-related files
├── models/         # Mongoose models (Listing, Review, User)
├── public/         # Static assets (CSS, JavaScript, images)
├── routes/         # Listing, review, and user routes
├── utils/          # Shared utilities and custom error handling
├── views/          # EJS templates
├── app.js          # Express application entry point
├── cloudConfig.js  # Cloudinary and Multer storage configuration
├── middleware.js   # Authentication, authorization, and validation middleware
├── schema.js       # Joi validation schemas
└── package.json
```

## Main Routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/` | Redirects to listings |
| GET | `/listings` | View all listings |
| GET | `/listings/new` | Show the new listing form (login required) |
| POST | `/listings` | Create a listing (login required) |
| GET | `/listings/:id` | View a listing |
| GET | `/listings/:id/edit` | Show the edit form (owner only) |
| PUT | `/listings/:id` | Update a listing (owner only) |
| DELETE | `/listings/:id` | Delete a listing (owner only) |
| POST | `/listings/:id/reviews` | Add a review (login required) |
| DELETE | `/listings/:id/reviews/:reviewId` | Delete a review (author only) |
| GET / POST | `/signup` | Register a user |
| GET / POST | `/login` | Log in |
| GET | `/logout` | Log out |

## Notes

- MongoDB Atlas is used for application data and session storage.
- Cloudinary stores uploaded listing images.
- Authentication and ownership checks protect listing and review actions.
- No automated test suite is currently configured in `package.json`.

## Author

**Hritik Dubey**

