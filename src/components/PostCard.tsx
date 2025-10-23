import React from "react";
import { Post } from "../types/Post";
import { Link } from "react-router-dom";

interface PostCardProps {
  post: Post;
  onDelete: (id: number) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onDelete }) => {
  return (
    <div className="post-card">
      <img src={post.thumbnail} alt={post.title} className="thumbnail" />
      <h3>{post.title}</h3>
      <p><b>Tác giả:</b> {post.author}</p>
      <p><b>Ngày đăng:</b> {post.date}</p>
      <p>{post.content.slice(0, 100)}...</p>
      <div className="actions">
        <Link to={`/posts/${post.id}`}>Đọc thêm</Link>
        <button onClick={() => onDelete(post.id)}>Xóa</button>
      </div>
    </div>
  );
};

export default PostCard;

