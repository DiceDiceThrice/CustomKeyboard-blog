# ⌨️ Custom Keyboard Blog

> **Subject:** Integrative Programming 2  
> **Author:** Filbert Gonzales (IT Major • Keyboard Enthusiast)  
> **Activity:** Integrative Programming 2 Activity — React Personal Blog

---

## 📌 Project Overview & Topic

This project is a personal blog application built with **React** and **Vite** documenting my journey into **custom mechanical keyboards**, switch modding, sound profiles, and desktop setup customization.

The featured article, **"Building My First Custom 65% Mechanical Keyboard"** (*August 11, 2025*), shares the authentic story of transitioning from a standard wireless keyboard to building a custom board after being inspired by a classmate's setup and typing sound. Comparing the tactile assembly to putting together a Gundam model kit, the post covers:
- Sourcing parts and assembling switches onto a barebones board.
- Aligning keycaps and configuring keyboard firmware.
- Exploring different acoustic sound profiles (quiet, thocky, and creamy).
- Future planned mods such as premium ceramic keycaps for enhanced acoustic feedback.

---

## 🧩 Component Architecture & Data Structure

The application follows a modular React component architecture with separated data:

### 1. Header Component (`src/components/Header.jsx`)
- Renders an **Integrative Programming 2 Activity** badge.
- Displays the blog title (*Custom Keyboard Blog*) and subtitle.
- Includes an author bio card with avatar (`FG`), author name (**Filbert Gonzales**), and title (*IT Major • Keyboard Enthusiast*).

### 2. Post Data Source (`src/data/posts.js`)
- Stores blog post records in a structured array of objects.
- Each post includes `id`, `title`, `date`, `category` (*Build Log*), `imageUrl`, and a multi-paragraph `content` array for structured rendering.

### 3. Main Feed & Post Rendering (`src/App.jsx`)
- Renders the post header with category tag and publication date.
- Displays high-resolution featured imagery with responsive layout.
- Dynamically iterates over the paragraph array to render readable, well-spaced typography.

### 4. Footer Component (`src/components/Footer.jsx`)
- Features a divider line and footer note: *"Built with React & Vite • Crafted with passion for mechanical keyboards"*.

---

## 💡 What I Learned About React Basics

1. **Component-Based Architecture:**
   - Breaking down the interface into `<Header />`, `<Footer />`, and dynamic post feed components keeps the codebase organized, reusable, and easy to maintain.
2. **Separation of Concerns & Data Management:**
   - Housing blog content in `src/data/posts.js` and importing it into the React component tree separates data logic from visual presentation.
3. **Dynamic List Rendering with `.map()`:**
   - Used JavaScript's `.map()` to dynamically render post cards and nested paragraph tags while supplying unique `key` props (`post.id` and paragraph indices) for efficient React virtual DOM reconciliation.
4. **Semantic HTML & Clean Styling:**
   - Utilized semantic elements (`<header>`, `<main>`, `<article>`, `<figure>`, `<footer>`) with custom CSS variables, responsive containers, and subtle UI hover effects.

---

## 🧗 Challenges Faced & Solutions

### Challenge 1: Multi-Paragraph Content Rendering from Data
- **Issue:** Storing long-form blog articles as a single monolithic string eliminated natural paragraph breaks and spacing in the browser.
- **Solution:** Structured the `content` field in `src/data/posts.js` as an array of paragraph strings, then mapped over each item in `App.jsx` to output individual `<p className="post-paragraph">` elements with clean typographic line height and margins.

### Challenge 2: Responsive Image Scaling
- **Issue:** Large featured keyboard images caused layout overflow on smaller viewports.
- **Solution:** Wrapped images inside a semantic `<figure>` element with `max-width: 100%`, `height: auto`, and `object-fit: cover` within `App.css`, complemented by `loading="lazy"` for performance.

