
import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:3000/api/users";

function App() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    age: "",
    role: "",
  });

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all users
  const fetchUsers = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  // Load users when page opens
  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Create new user
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to create user");
      }

      alert("User created successfully!");

      setFormData({
        fullName: "",
        email: "",
        age: "",
        role: "student",
      });

      fetchUsers();
    } catch (error) {
      alert("Error creating user");
      console.error(error);
    }
  };

  // Delete user
  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete user");
      }

      alert("User deleted successfully!");
      fetchUsers();
    } catch (error) {
      alert("Error deleting user");
      console.error(error);
    }
  };

  return (
    <div className="container">
      <h1>User Management</h1>

      <div className="form-card">
        <h2>Add New User</h2>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter your name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Age</label>
          <input
            type="number"
            name="age"
            placeholder="Enter age"
            value={formData.age}
            onChange={handleChange}
            required
          />

          <label>Role</label>
<select
  name="role"
  value={formData.role}
  onChange={handleChange}
>
  <option value="student">Student</option>
  <option value="faculty">Faculty</option>
</select>

          <button type="submit">Create User</button>
        </form>
      </div>

      <div className="users-card">
        <h2>All Users</h2>

        {loading ? (
          <p>Loading users...</p>
        ) : users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          users.map((user) => (
            <div className="user-item" key={user._id}>
              <div>
                <h3>{user.fullName}</h3>
                <p>Email: {user.email}</p>
                <p>Age: {user.age}</p>
                <p>Role: {user.role}</p>
              </div>

              <button
                className="delete-btn"
                onClick={() => handleDelete(user._id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
