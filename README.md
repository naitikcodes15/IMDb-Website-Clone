# IMDb Clone Project

This is a fully responsive, highly interactive clone of the IMDb homepage and celebrity detail pages, built entirely from scratch without the use of any frontend frameworks like React or Vue.

## 🚀 What This Project Teaches

This project is an excellent portfolio piece demonstrating core frontend development skills. Building this project teaches:

- **Vanilla DOM Manipulation:** How to create, render, and update HTML elements dynamically using pure JavaScript (`document.createElement`, `innerHTML`).
- **Single Page Application (SPA) Routing:** How to swap between different "views" (like the Home Page and the Celebrity Detail Page) seamlessly without requiring a page reload.
- **State Management:** Managing complex nested objects and arrays of data (movies, platforms, photo URLs, actors) and rendering them to the UI based on user interactions.
- **Modern CSS Layouts:** Utilizing CSS Flexbox and Grid to create a complex, responsive design that looks great on mobile, tablet, and desktop screens.
- **Interactive UI Components:** Building functional carousels (Up Next), dynamic tab switching (Streaming Platforms), and light/dark mode toggles.
- **Complex Modals & Iframes:** Creating custom full-screen lightbox viewers for high-resolution images and securely embedding YouTube video iframes for movie trailers.

## 💻 How to Run Locally

Because modern web browsers have strict security policies for local files (the `file:///` protocol), some features like YouTube embeds or high-res cross-origin images might be blocked if you just double-click the `index.html` file. 

To get the full experience exactly as it would appear on a real website, you should run it using a local development server.

### Steps to Host Locally:

1. **Open your Terminal** (or Command Prompt).
2. **Navigate to this folder** where the project files are located:
   ```bash
   cd /path/to/IMDb
   ```
3. **Start a local Python server** (Python is pre-installed on most Macs and Linux machines):
   ```bash
   python3 -m http.server 8000
   ```
   *(If you are on an older machine or Windows, try `python -m http.server 8000`)*
4. **Open your web browser** and go to:
   [http://localhost:8000/](http://localhost:8000/)

That's it! The website will now run smoothly with all videos, tabs, and photo galleries working perfectly.

## ✨ Features
- Fully functional streaming platform tabs.
- Horizontal scrolling carousels.
- Dedicated profile pages for actors with real movie posters and high-quality portraits.
- Responsive Light/Dark theme.
- Dynamic Search Bar functionality.
