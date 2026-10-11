import { useEffect, useState } from "react";
import { getProfile } from "../services/authAPI";

function Profile() {
  const [user, setUser] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await getProfile(token);
      setUser(data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!user) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1>My Profile</h1>

      <p>Name: {user.name}</p>

      <p>Email: {user.email}</p>

      <p>Phone: {user.phone}</p>

      <p>Role: {user.role}</p>
    </div>
  );
}

export default Profile;