import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comment, setComment] = useState("");

  const fetchPost = async () => {
    const res = await api.get(`/posts/${id}`);
    setPost(res.data);
  };

  const addComment = async () => {
    await api.post(`/posts/comment/${id}`, { text: comment });
    setComment("");
    fetchPost();
  };

  useEffect(() => {
    fetchPost();
  }, []);

  if (!post) return <p>Loading...</p>;

  return (
    <div className="feed-container">
      <img src={post.imageUrl} className="post-image" />
      <p>{post.caption}</p>

      <h4>Comments</h4>
      {post.comments.map((c, i) => (
        <p key={i}>
          <b>{c.user.username}:</b> {c.text}
        </p>
      ))}

      <input
        placeholder="Add comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button onClick={addComment}>Post</button>
    </div>
  );
};

export default PostDetail;
