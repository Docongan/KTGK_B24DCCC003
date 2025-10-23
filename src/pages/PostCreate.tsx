import React from "react";
import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { Post } from "../types/Post";

const PostCreate: React.FC = () => {
  const navigate = useNavigate();

  const handleCreate = (post: Post) => {
    alert("Đăng bài thành công!");
    navigate("/");
  };

  return (
    <div>
      <h2>Đăng bài viết mới</h2>
      <PostForm onSubmit={handleCreate} onCancel={() => navigate("/")} />
    </div>
  );
};

export default PostCreate;
