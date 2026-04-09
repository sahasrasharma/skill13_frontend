import React, { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetch(`${API_URL}/students`)
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  return (
    <div>
      <h1>Student Data</h1>
      {students.map((s) => (
        <p key={s.id}>{s.name}</p>
      ))}
    </div>
  );
}

export default App;