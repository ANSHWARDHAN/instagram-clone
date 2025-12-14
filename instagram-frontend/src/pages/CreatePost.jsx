import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const CreatePost = () => {
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");
  const navigate = useNavigate();

  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      await api.post("/posts", { imageUrl, caption });
      navigate("/feed");
    } catch (err) {
      alert("Post creation failed");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleCreate}>
        <h2>Create Post</h2>

        <input
          type="text"
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />

        <button type="submit">Post</button>
      </form>
    </div>
  );
};

export default CreatePost;
