import React, { useState } from "react";
import { Post } from "../types/Post";

interface PostFormProps {
  initialPost?: Post;
  onSubmit: (post: Post) => void;
  onCancel: () => void;
}

const PostForm: React.FC<PostFormProps> = ({ initialPost, onSubmit, onCancel }) => {
  const [post, setPost] = useState<Post>(
    initialPost || {
      id: Date.now(),
      title: "",
      author: "",
      thumbnail: "",
      content: "",
      category: "Khác",
      date: new Date().toISOString().split("T")[0],
    }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPost({ ...post, [name]: value });
  };

  const validate = () => {
    if (post.title.length < 10) return "Tiêu đề phải có ít nhất 10 ký tự";
    if (post.author.length < 3) return "Tác giả phải có ít nhất 3 ký tự";
    if (post.content.length < 50) return "Nội dung phải có ít nhất 50 ký tự";
    return "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      alert(err);
      return;
    }
    onSubmit(post);
  };

  return (
    <form onSubmit={handleSubmit} className="post-form">
      <label>Tiêu đề:</label>
      <input name="title" value={post.title} onChange={handleChange} />

      <label>Tác giả:</label>
      <input name="author" value={post.author} onChange={handleChange} />

      <label>Ảnh thumbnail (URL):</label>
      <input name="thumbnail" value={post.thumbnail} onChange={handleChange} />

      <label>Nội dung:</label>
      <textarea name="content" rows={10} value={post.content} onChange={handleChange} />

      <label>Thể loại:</label>
      <select name="category" value={post.category} onChange={handleChange}>
        <option value="Công nghệ">Công nghệ</option>
        <option value="Du lịch">Du lịch</option>
        <option value="Ẩm thực">Ẩm thực</option>
        <option value="Đời sống">Đời sống</option>
        <option value="Khác">Khác</option>
      </select>

      <div className="buttons">
        <button type="submit">Lưu</button>
        <button type="button" onClick={onCancel}>Hủy</button>
      </div>
    </form>
  );
};

export default PostForm;
