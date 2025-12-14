import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/profile.css";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  const fetchProfile = async () => {
    const res = await api.get("/users/me");
    setUser(res.data.user);
    setPosts(res.data.posts);
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-info">
          <h3>{user.username}</h3>
          <div className="profile-stats">
            <span>{user.followers.length} Followers</span>
            <span>{user.following.length} Following</span>
          </div>
        </div>
      </div>

      <div className="profile-posts">
        {posts.map((post) => (
          <img key={post._id} src={post.imageUrl} alt="post" />
        ))}
      </div>
    </div>
  );
};

export default Profile;
