
import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "./firebase";

function Dashboard() {

  const handleLogout = async () => {
    try {
      await signOut(auth);

      alert("Logout Successfully!");

    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div>
      <h1>Welcome to Dashboard</h1>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
