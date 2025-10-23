import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { samplePosts } from "../data/samplePosts";
import PostForm from "../components/PostForm";
import { Post } from "../types/Post";

const PostEdit: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = samplePosts.find((p) => p.id === Number(id));

  if (!post) return <p>Không tìm thấy bài viết!</p>;

  const handleUpdate = (updatedPost: Post) => {
    alert("Cập nhật thành công!");
    navigate(`/posts/${updatedPost.id}`);
  };

  return (
    <div>
      <h2>Chỉnh sửa bài viết</h2>
      <PostForm initialPost={post} onSubmit={handleUpdate} onCancel={() => navigate(-1)} />
    </div>
  );
};

export default PostEdit;
