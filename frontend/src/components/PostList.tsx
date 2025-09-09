
import type { Post } from "../types/Post";
import PostItem from "./PostItem";

interface PostListProps {
  posts: Post[];
}

function PostList({ posts }: PostListProps) {
  return (
    <div>
      <h2>All Posts</h2>
      {posts.map((post) => (
        <PostItem key={post.id} post={post} showLink />
      ))}
    </div>
  );
}

export default PostList;
