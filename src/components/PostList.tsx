import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Post } from "../types/Post";
import PostCard from "../components/PostCard";
import { samplePosts } from "../data/samplePosts";

const PostList: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(samplePosts);
  const [filter, setFilter] = useState("");

  const handleDelete = (id: number) => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts(posts.filter((p) => p.id !== id));
    }
  };

  const filteredPosts = posts.filter((p) =>
    p.title.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Danh sách bài viết ({filteredPosts.length})</h1>
      <div className="top-bar">
        <input
          type="text"
          placeholder="Tìm kiếm theo tiêu đề..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <Link to="/create" className="btn">Viết bài mới</Link>
      </div>

      <div className="grid">
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
};

export default PostList;

