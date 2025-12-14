import api from "../services/api";
import CommentBox from "./CommentBox";

const PostCard = ({ post, refreshFeed }) => {
  const handleLike = async () => {
    await api.post(`/posts/like/${post._id}`);
    refreshFeed();
  };

  return (
    <div className="post-card">
      <div className="post-header">
        {post.user.username}
      </div>

      <img
        src={post.imageUrl}
        alt="post"
        className="post-image"
      />

      <div className="post-content">
        <div className="post-actions">
          <button onClick={handleLike}>
            ❤️ {post.likes.length}
          </button>
        </div>

        <p className="caption">{post.caption}</p>

        {post.comments.slice(0, 2).map((c, i) => (
          <p key={i} className="comment">
            <span>{c.user.username}</span> {c.text}
          </p>
        ))}

        <CommentBox postId={post._id} refreshFeed={refreshFeed} />
      </div>
    </div>
  );
};

export default PostCard;
