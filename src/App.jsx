
import { useEffect, useState } from "react";
import {
  getAllPosts,
  createPost,
  updatePost,
  deletePost,
} from "./services/postService";
import "./App.css";

const initialForm = {
  title: "",
  content: "",
  author: "",
};

function App() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await getAllPosts();
      setPosts(response.data);
      setError("");
    } catch (err) {
      setError("Unable to fetch posts. Check your backend.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId !== null) {
        await updatePost({
          ...form,
          id: editingId,
        });
      } else {
        await createPost(form);
      }

      setForm(initialForm);
      setEditingId(null);
      await fetchPosts();
    } catch (err) {
      setError("Unable to save post.");
      console.error(err);
    }
  };

  const handleEdit = (post) => {
    setEditingId(post.id);

    setForm({
      title: post.title,
      content: post.content,
      author: post.author,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) {
      return;
    }

    try {
      await deletePost(id);
      await fetchPosts();
    } catch (err) {
      setError("Unable to delete post.");
      console.error(err);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(initialForm);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>My Blog</h1>
        <p>Share your thoughts with the world.</p>
      </header>

      <main className="container">
        <section className="form-section">
          <h2>
            {editingId !== null ? "Edit Post" : "Create New Post"}
          </h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="title"
              placeholder="Post title"
              value={form.title}
              onChange={handleChange}
              required
            />

            <textarea
              name="content"
              placeholder="Write your content..."
              value={form.content}
              onChange={handleChange}
              required
              rows="5"
            />

            <input
              type="text"
              name="author"
              placeholder="Author name"
              value={form.author}
              onChange={handleChange}
              required
            />

            <div className="form-actions">
              <button type="submit" className="primary-btn">
                {editingId !== null ? "Update Post" : "Create Post"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={cancelEdit}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="posts-section">
          <div className="section-heading">
            <h2>All Blog Posts</h2>
            <button onClick={fetchPosts} className="refresh-btn">
              Refresh
            </button>
          </div>

          {error && <p className="error">{error}</p>}

          {loading ? (
            <p>Loading posts...</p>
          ) : posts.length === 0 ? (
            <p className="empty">No posts available. Create your first post!</p>
          ) : (
            <div className="posts-grid">
              {posts.map((post) => (
                <article className="post-card" key={post.id}>
                  <h3>{post.title}</h3>

                  <p className="content">{post.content}</p>

                  <p className="author">
                    Written by <strong>{post.author}</strong>
                  </p>

                  <div className="post-actions">
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(post)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(post.id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
