import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import type { Post } from "./types/Post";
import PostList from "./components/PostList";
import AddPost from "./components/AddPost";
import PostPage from "./Pages/PostPage";
import NavBar from "./components/NavBar";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import "./styles.css";
function App() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      title: "First Post",
      content: "Hello World!",
      comments: [{ id: 1, text: "Nice post!" }],
    },
  ]);

  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState<{ email: string; username: string } | null>(
    null
  );

  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuth(true);
    }
  }, []);

  const addPost = (title: string, content: string) => {
    const newPost: Post = {
      id: posts.length + 1,
      title,
      content,
      comments: [],
    };
    setPosts([...posts, newPost]);
  };

  const addComment = (postId: number, text: string) => {
    setPosts(
      posts.map((p) =>
        p.id === postId
          ? { ...p, comments: [...p.comments, { id: p.comments.length + 1, text }] }
          : p
      )
    );
  };

  const handleLogin = (email: string, username: string) => {
    setIsAuth(true);
    setUser({ email, username });
    localStorage.setItem("currentUser", JSON.stringify({ email, username }));
  };

  const handleSignup = (email: string, username: string) => {
    setIsAuth(true);
    setUser({ email, username });
    localStorage.setItem("currentUser", JSON.stringify({ email, username }));
  };

  const handleLogout = () => {
    setIsAuth(false);
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <Router>
      <div className="container">
        <NavBar isAuth={isAuth} onLogout={handleLogout} />
        <h1>📖 My Blog {user && `(Welcome, ${user.username})`}</h1>
        <Routes>
          <Route
            path="/"
            element={
              <>
                {isAuth && <AddPost onAdd={addPost} />}
                <PostList posts={posts} />
              </>
            }
          />
          <Route
              path="/post/:id"
              element={
                <PostPage
                  posts={posts}
                  onAddComment={addComment}
                  isAuth={isAuth} // pass auth state
                />
              }
            />

          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<Signup onSignup={handleSignup} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
