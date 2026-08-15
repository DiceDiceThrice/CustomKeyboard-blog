import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import { posts } from './data/posts';
import './App.css';

function App() {
  return (
    <div className="app-container">
      {/* Header Component */}
      <Header />

      {/* Main Blog Post Feed */}
      <main className="main-content">
        <section className="posts-feed">
          {posts.map((post) => (
            <article key={post.id} className="post-card">
              {/* Post Meta */}
              <div className="post-header">
                <span className="post-category">{post.category}</span>
                <span className="post-date">{post.date}</span>
              </div>

              {/* Post Title */}
              <h2 className="post-title">{post.title}</h2>

              {/* Featured Image with Caption */}
              <figure className="post-image-container">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="post-image"
                  loading="lazy"
                />
                <figcaption className="post-caption">
                  📷 {post.imageCaption}
                </figcaption>
              </figure>

              {/* Full Post Body */}
              <div className="post-body">
                {post.content.map((paragraph, index) => (
                  <p key={index} className="post-paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </section>
      </main>

      {/* Footer Component */}
      <Footer />
    </div>
  );
}

export default App;
