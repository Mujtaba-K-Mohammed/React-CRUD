import { useEffect, useState } from "react";
import PostList from "./components/PostList";
import PostForm from "./components/PostForm";
import "./App.css";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

function App() {
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);

  // GET
  const fetchPosts = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setPosts(data.slice(0, 5));
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // POST
  const addPost = async (post) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(post),
    });

    const newPost = await res.json();
    setPosts([newPost, ...posts]);
  };

  // PUT
  const updatePost = async (post) => {
    const res = await fetch(`${API_URL}/${selectedPost.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(post),
    });

    const updated = await res.json();

    setPosts(posts.map((p) => (p.id === selectedPost.id ? updated : p)));

    setSelectedPost(null);
  };

  // DELETE
  const deletePost = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setPosts(posts.filter((p) => p.id !== id));
  };

  return (
    <div className="container">
      <h1>React CRUD App</h1>

      <PostForm
        onSubmit={selectedPost ? updatePost : addPost}
        selectedPost={selectedPost}
      />

      <PostList
        posts={posts}
        onUpdate={(post) => setSelectedPost(post)}
        onDelete={deletePost}
      />
    </div>
  );
}

export default App;
