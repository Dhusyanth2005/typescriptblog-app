
import type { Post } from "../types/Post";
import { Link } from "react-router-dom";

interface PostItemProps {
  post: Post;
  showLink?: boolean; // optional → show "Read More"
}

function PostItem({ post, showLink = false }: PostItemProps) {
  return (
    <div className="PostItem">
      <h3>{post.title}</h3>
      <p>{post.content.substring(0, 100)}...</p>

      {showLink && (
        <Link to={`/post/${post.id}`} style={{ textDecoration: "none" }}>
          🔗 Read More ({post.comments.length} comments)
        </Link>
      )}
    </div>
  );
}

export default PostItem;
