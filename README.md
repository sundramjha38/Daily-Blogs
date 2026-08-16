# 🎓 Daily Blogs

A sleek and responsive blog platform built with React 19 and Tailwind CSS v4. It fetches blog data from a public API, supports category and tag-based filtering, and displays paginated blog content with a clean reading experience.

## ✨ Features

- 📡 Fetches live blog posts from a public REST API
- 🗂️ Filter blogs by category and tag pages
- 🔎 Browse individual blog posts with related content
- 📄 Pagination for navigating multiple pages of blog posts
- 🎨 Clean, editorial-style UI with a natural light theme
- ⚡ Built with Vite for a fast, modern frontend workflow

## 🎥 Demo

[![App Demo](/src/assets/demo.gif)]

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| ⚛️ **Frontend** | React 19 |
| ⚡ **Build Tool** | Vite 8 |
| 🎨 **Styling** | Tailwind CSS v4 · `@tailwindcss/vite` |
| 🧭 **Routing** | React Router DOM |
| 🔗 **API Integration** | Fetch API |
| 🧠 **State Management** | React Context API |

## 📂 Project Structure

```bash
src/
├── components/
│   ├── BlogDetails.jsx   # Blog card with title, meta, tags, category link
│   ├── Blogs.jsx         # Renders the current list of blog posts
│   ├── Headers.jsx      # Main page header
│   ├── Pagination.jsx    # Previous / next pagination controls
│   └── Spinner.jsx       # Loading indicator
├── context/
│   └── Appcontext.jsx    # Global blog data, page state, fetch logic
├── pages/
│   ├── Home.jsx          # Home page with list of blogs
│   ├── BlogPage.jsx      # Individual blog details page
│   ├── TagPage.jsx       # Blogs filtered by selected tag
│   └── CategoryPage.jsx  # Blogs filtered by selected category
├── App.jsx               # Route setup and fetch logic
├── baseUrl.jsx           # API base URL
├── main.jsx              # App entry point
├── index.css             # Global styles
├── App.css               # App-specific styling
└── assets/
    └── ...
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/daily-blogs.git
cd daily-blogs

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be running at `http://localhost:5173`.

## 📌 Notes

- This project uses a public API for blog content.
- Category and tag routes are derived from the URL path and used to call the API with the correct filter query.
- The app uses React Context for shared blog data and pagination state.

## 📄 License

This project is open source and available under the [MIT License](https://github.com/sundramjha38/-Top-Courses/blob/main/LICENSE).
