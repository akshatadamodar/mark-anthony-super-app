import { useSelector } from "react-redux";
import "./UserCard.css";

function UserCard() {
  const user = useSelector((state) => state.user);

  return (
    <div className="user-card">
      <h2>User Profile</h2>

      <div className="info">
        <p><span>Name:</span> {user.name}</p>
        <p><span>Username:</span> {user.username}</p>
        <p><span>Email:</span> {user.email}</p>
        <p><span>Mobile:</span> {user.mobile}</p>
      </div>
    </div>
  );
}

export default UserCard;