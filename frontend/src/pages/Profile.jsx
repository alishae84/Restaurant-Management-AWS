
import { useEffect, useState } from "react";
import { getProfile } from "../services/authAPI";

function Profile() {
  const [user, setUser] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      try {
        const data = await getProfile(token);

        if (active) {
          setUser(data);
        }
      } catch (error) {
        console.log(error);
      }
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, [token]);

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
