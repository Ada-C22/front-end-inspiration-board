# 🌍 Explore the World – Travel Inspiration Board

**Discover places. Save inspiration. Plan your next adventure.**

## 📌 Project Overview

Explore the World is a full-stack travel inspiration board application that helps users discover, collect, and organize travel ideas in one place.

Users can create personalized travel boards, save destination inspiration, add travel messages and images, and organize their favorite places. The application provides a visually engaging experience with a travel-inspired interface designed to make exploring and planning adventures enjoyable.

The frontend is built using **React, Vite, JavaScript, and CSS**, with Axios for communicating with the Flask backend API.

## ✨ Features

### 📍 Board Management
- **Create Travel Boards:** Create personalized boards using a title and owner's name.
- **View Travel Boards:** Browse and select existing travel inspiration boards.
- **Delete Boards:** Remove specific boards that are no longer needed.

### 🖼️ Travel Inspiration Cards
- **Add Travel Cards:** Add travel messages and destination inspiration to selected boards.
- **Display Images:** Showcase destination images on travel inspiration cards.
- **Like Cards:** Like favorite travel inspiration cards.
- **Delete Cards:** Remove individual cards from a board.

### 🎨 User Interface & Experience
- **Travel-Themed Design:** Enjoy an aesthetic interface inspired by destinations around the world.
- **Customizable Color Palettes:** Switch between different color palettes to personalize the application.
- **Light and Dark Themes:** Toggle between light and dark viewing experiences.
- **Responsive Design:** Enjoy a user-friendly layout across different screen sizes.

## 🔄 Application Data Flow

1. Users open the application and view available travel boards.
2. The frontend sends an API request to retrieve boards from the Flask backend.
3. Users select a board to explore its associated travel inspiration cards.
4. Users can create new boards and add travel cards.
5. Users can like or delete individual cards.
6. Users can delete specific boards when they are no longer needed.
7. Axios sends requests to the backend API to create, retrieve, update, and delete application data.
8. The frontend updates the interface to reflect the latest changes.

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- A running Flask backend API

### 1. Clone the repository

```bash
git clone YOUR_FRONTEND_REPOSITORY_URL
```

### 2. Navigate to the frontend directory

```bash
cd YOUR_FRONTEND_FOLDER
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the frontend root directory:

```env
VITE_BACKEND_URL=http://127.0.0.1:5000
```

For a deployed application, configure the environment variable with your deployed backend URL.

**Note:** Make sure the environment variable name matches the one used in your Axios configuration.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 🖼️ Image Handling

The application supports displaying travel images on inspiration cards.

For image previews, the browser can use `URL.createObjectURL()` to display a selected image before uploading it. This creates a temporary preview rather than permanent storage.

For persistent image storage, the application can use an Amazon S3-based upload workflow:

1. The user selects an image.
2. The frontend requests a secure presigned upload URL.
3. The image is uploaded to Amazon S3.
4. The image URL is associated with the corresponding travel card.
5. The frontend displays the saved image.

This approach separates image storage from application data and allows images to be stored efficiently in cloud object storage.

## 🚀 Deployment

The application is designed to support independent frontend and backend deployment.

- **Frontend:** https://front-end-inspiration-board.amplify.app/
- **Backend API:** https://d2jm5n1twpx8hy.cloudfront.net/boards

The frontend communicates with the deployed Flask API through environment-based configuration.

## 👩‍💻 Development Team

**Frontend Developers**
- Divya Palusa
- Angelyn

**Backend Developers**
- Youn
- Cady

**Explore the World – Your next adventure starts with inspiration! ** 🌎**
