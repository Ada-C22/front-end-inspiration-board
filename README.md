# 🌍 Explore the World – Travel Inspiration Board

**Discover places.** Save inspirations. **Plan your next adventures.**

## 📸 Preview

![Homepage](Screenshots/Homepage.png)

<details>
<summary>View more screenshots</summary>

### Display Cards
![Display Cards](Screenshots/Displaycards.png)

### New Board Form
![New Board Form](Screenshots/New%20board%20form.png)

### Travel Card
![Travel Card](Screenshots/travel%20card.png)

### Color Palette Themes
![Color Palette Themes](Screenshots/Colour-Pallete%20themes.png)

</details>

## 📌 Project Overview

Explore the World is a full-stack travel inspiration board application that helps users discover, collect, and organize travel ideas in one place.

Users can create personalized travel boards, save destination inspiration, add travel messages and images, sort cards, and organize their favorite places. The application provides a visually engaging experience with a travel-inspired interface designed to make exploring and planning adventures enjoyable.

The frontend is built using **React 19, Vite, JavaScript, and CSS**, with Axios for communicating with the Flask backend API and AWS cloud services for hosting and image storage.

## 🛠️ Tech Stack

### Frontend
- **React 19** & **Vite**
- **JavaScript (ES6+)** & **CSS**
- **Axios** (HTTP client)
- **Vitest** & **React Testing Library** (unit & component testing)
- **ESLint** (code quality & linting)

### Backend & Cloud
- **Python**, **Flask**, & **SQLAlchemy**
- **PostgreSQL**
- **AWS Amplify** (frontend hosting)
- **AWS CloudFront** & **Elastic Beanstalk** (backend API hosting & routing)
- **Amazon S3** & **AWS Lambda** (presigned URL image uploads)

## ✨ Features

### 📍 Board Management
- **Create Travel Boards:** Create personalized boards using a title and owner's name.
- **View Travel Boards:** Browse and select existing travel inspiration boards.
- **Delete Boards:** Remove specific boards that are no longer needed.

### 🖼️ Travel Inspiration Cards
- **Add Travel Cards:** Add travel messages and destination inspiration to selected boards (with a 40-character message limit and form validation).
- **Display & Upload Images:** Preview selected images locally and upload destination images to Amazon S3 via presigned URLs.
- **Sort Cards:** Sort cards by ID, alphabetically by message, or by `likes_count`.
- **Like Cards:** Like favorite travel inspiration cards.
- **Delete Cards:** Remove individual cards from a board.

### 🎨 User Interface & Experience
- **Travel-Themed Design:** Enjoy an aesthetic interface inspired by destinations around the world, complete with a custom SVG favicon and Open Graph link previews.
- **Customizable Color Palettes:** Switch between different color palettes to personalize the application.
- **Responsive Design:** Enjoy a user-friendly layout across different screen sizes.

## 📁 Project Structure

```text
front-end-inspiration-board/
├── public/
│   └── images/
│       ├── favicon.svg
│       └── travel-background.jpg
├── Screenshots/
│   ├── Colour-Pallete themes.png
│   ├── Displaycards.png
│   ├── Homepage.png
│   ├── New board form.png
│   └── travel card.png
├── src/
│   ├── components/
│   │   ├── Board.jsx
│   │   ├── BoardList.jsx
│   │   ├── Card.jsx
│   │   ├── CardList.jsx
│   │   ├── NewBoardForm.jsx
│   │   └── NewCardForm.jsx
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## 🔄 Application Data Flow

1. Users open the application and view available travel boards.
2. The frontend sends an API request to retrieve boards from the Flask backend.
3. Users select a board to explore and sort its associated travel inspiration cards.
4. Users can create new boards and add travel cards (including optional image uploads).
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
git clone https://github.com/angelynaliem/front-end-inspiration-board.git
```

### 2. Navigate to the frontend directory

```bash
cd front-end-inspiration-board
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the frontend root directory:

```env
VITE_BACKEND_URL=http://127.0.0.1:5000
VITE_PRESIGNED_URL=YOUR_AWS_LAMBDA_PRESIGNED_URL
```

For a deployed application, configure these environment variables in your hosting platform (e.g., AWS Amplify) with your deployed backend and Lambda URLs.

**Note:** Make sure the environment variable names match the ones referenced via `import.meta.env` in your Axios configuration. If you run into CORS errors locally, verify that `VITE_BACKEND_URL` points to your local Flask server (rather than the deployed CloudFront URL) and that Flask-CORS allows requests from `http://localhost:5173`.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 🧪 Testing & Available Scripts

Run these commands from the frontend root directory:

- `npm run dev` — Starts the local Vite development server with Hot Module Replacement.
- `npm test` — Runs the Vitest and React Testing Library test suite.
- `npm run lint` — Runs ESLint across the project to check code quality and hook rules.
- `npm run build` — Bundles and minifies the app into the `dist/` folder for production.
- `npm run preview` — Serves the production `dist/` build locally for verification.

## 🖼️ Image Handling

The application supports previewing and uploading travel images on inspiration cards.

For image previews, the browser uses `URL.createObjectURL()` to display a selected image before uploading it. This creates a temporary preview rather than permanent storage.

For persistent image storage, the application uses an Amazon S3-based upload workflow:

1. The user selects an image in `NewCardForm`.
2. The frontend sends a `GET` request to `VITE_PRESIGNED_URL` (AWS Lambda) to receive a secure presigned upload URL.
3. The frontend uploads the image directly to Amazon S3 using a `PUT` request.
4. The query parameters are stripped from the URL, and the clean `image_url` is saved with the corresponding travel card via the Flask API.
5. The frontend displays the saved image.

This approach separates image storage from application data and allows images to be stored efficiently in cloud object storage.

## 🚀 Deployment & Repositories

The application uses independent frontend and backend deployments:

- **Frontend (AWS Amplify):** [https://front-end-inspiration-board.amplify.app/](https://front-end-inspiration-board.amplify.app/)
- **Backend API (AWS CloudFront / Elastic Beanstalk):** [https://d2jm5n1twpx8hy.cloudfront.net](https://d2jm5n1twpx8hy.cloudfront.net)
- **Frontend Repository:** [https://github.com/angelynaliem/front-end-inspiration-board](https://github.com/angelynaliem/front-end-inspiration-board)
- **Backend Repository:** [https://github.com/cmerkle1/back-end-inspiration-board](https://github.com/cmerkle1/back-end-inspiration-board)

The frontend communicates with the deployed Flask API through environment-based configuration.

## 🔮 Future Enhancements

- User authentication and private boards
- Backend-powered sorting and pagination for large card collections
- Drag-and-drop card reordering and cross-board organization for a more intuitive visual workflow
- Automated image cleanup on card deletion, triggering a backend or Lambda process to remove orphaned files from S3
- TypeScript migration
- Frontend CI/CD checks 
- Expanded cloud monitoring and rate limiting 
