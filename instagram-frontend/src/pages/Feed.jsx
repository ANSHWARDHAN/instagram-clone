import { useEffect, useState } from "react";
import api from "../services/api";
import PostCard from "../components/PostCard";
import "../styles/feed.css";

const Feed = () => {
  const [posts, setPosts] = useState([]);

  const fetchFeed = async () => {
    try {
      const res = await api.get("/posts/feed");
      setPosts(res.data);
    } catch (err) {
      alert("Failed to load feed");
    }
  };

  useEffect(() => {
    fetchFeed();
  }, []);

  return (
    <div className="feed-container">
      {posts.length === 0 && <p>No posts to show</p>}

      {posts.map((post) => (
        <PostCard key={post._id} post={post} refreshFeed={fetchFeed} />
      ))}
    </div>
  );
};

export default Feed;
