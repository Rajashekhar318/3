import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const getStudents = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/students");

        if (!response.ok) {
        throw new Error("Failed to fetch students");
        }

        const data = await response.json();

        setStudents(data);
      } catch (error) {
        alert("Backend Connection Failed");
      }
    };

    getStudents();
  }, []);

  const handleLogout = () => {
  localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="container">
      <div className="form">
        <h2>Dashboard</h2>

        <button onClick={handleLogout}>Logout</button>

        <h3>Registered Students</h3>

        {students.map((student) => (
          <div className="student" key={student._id}>
            <p>{student.name}</p>
            <p>{student.email}</p>
            <p>{student.course}</p>
            <p>{student.roll}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
