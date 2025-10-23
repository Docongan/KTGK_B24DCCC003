import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { samplePosts } from "../data/samplePosts";

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = samplePosts.find((p) => p.id === Number(id));

  if (!post) return <p>Không tìm thấy bài viết!</p>;

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      alert("Đã xóa bài viết!");
      navigate("/");
    }
  };

  return (
    <div className="post-detail">
      <h2>{post.title}</h2>
      <p><b>Tác giả:</b> {post.author}</p>
      <p><b>Ngày đăng:</b> {post.date}</p>
      <img src={post.thumbnail} alt={post.title} />
      <p>{post.content}</p>
      <div className="actions">
        <button onClick={() => navigate(-1)}>Quay lại</button>
        <Link to={`/posts/edit/${post.id}`}>Chỉnh sửa</Link>
        <button onClick={handleDelete}>Xóa bài viết</button>
      </div>
    </div>
  );
};

export default PostDetail;
