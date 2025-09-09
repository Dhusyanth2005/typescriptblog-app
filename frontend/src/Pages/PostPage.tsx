import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import type { Post } from "../types/Post";
import PostItem from "../components/PostItem";

interface PostPageProps {
  posts: Post[];
  onAddComment: (postId: number, text: string) => void;
  isAuth: boolean; // add this
}


function PostPage({ posts, onAddComment ,isAuth}: PostPageProps) {
  const { id } = useParams<{ id: string }>();
  const post = posts.find((p) => p.id === Number(id));
  const [comment, setComment] = useState("");

  if (!post) return <h2>Post not found</h2>;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    onAddComment(post.id, comment);
    setComment("");
  };

  return (
    <div>
      <Link to="/">⬅ Back</Link>
      <PostItem post={post} />
      <h3>Comments</h3>
      {post.comments.length === 0 ? (
        <p>No comments yet.</p>
      ) : (
        <ul>
          {post.comments.map((c) => (
            <li key={c.id}>{c.text}</li>
          ))}
        </ul>
      )}

      {!isAuth ? (
  <p>⚠️ Login to add a comment</p>
) : (
  <form onSubmit={handleSubmit} style={{ marginTop: "10px" }}>
    <input
      type="text"
      placeholder="Add a comment..."
      value={comment}
      onChange={(e) => setComment(e.target.value)}
      style={{ padding: "5px" }}
    />
    <button type="submit" style={{ marginLeft: "5px" }}>
      Add
    </button>
  </form>
)}

    </div>
  );
}

export default PostPage;
