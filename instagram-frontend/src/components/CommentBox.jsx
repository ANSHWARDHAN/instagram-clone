import { useState } from "react";
import api from "../services/api";

const CommentBox = ({ postId, refreshFeed }) => {
  const [text, setText] = useState("");

  const submitComment = async () => {
    if (!text.trim()) return;

    await api.post(`/posts/comment/${postId}`, { text });
    setText("");
    refreshFeed();
  };

  return (
    <div style={{ marginTop: "8px" }}>
      <input
        type="text"
        placeholder="Add a comment..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: "70%", padding: "5px" }}
      />
      <button onClick={submitComment}>Post</button>
    </div>
  );
};

export default CommentBox;
