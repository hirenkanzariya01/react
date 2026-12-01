
import React, { useState } from 'react';

function App() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [students, setStudents] = useState(
    JSON.parse(localStorage.getItem("students")) || []
  );

  const [editIndex, setEditIndex] = useState(null);

  const saveData = () => {

    if (name === "" || email === "") {
      alert("Please Enter Details");
      return;
    }

    let newStudent = {
      name: name,
      email: email
    };

    let newData = [...students];

    if (editIndex === null) {
      newData.push(newStudent);
    } else {
      newData[editIndex] = newStudent;
      setEditIndex(null);
    }

    setStudents(newData);
    localStorage.setItem(
      "students",
      JSON.stringify(newData)
    );
    setName("");
    setEmail("");

  };

  const editData = (index) => {
    setName(students[index].name);
    setEmail(students[index].email);
    setEditIndex(index);
  };


  const deleteData = (index) => {
    let newData = students.filter(
      (student, i) => i !== index
    );
    setStudents(newData);
    localStorage.setItem(
      "students",
      JSON.stringify(newData)
    );
  };

  return (
    <div>

      <h1>Localbox Miner</h1>

      <h2>Student Details</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={saveData}>
        {editIndex === null ? "Add Student" : "Update Student"}
      </button>

      <hr />

      <h2>All Students</h2>

      {students.map((student, index) => (

        <div key={index}>

          <h3>{student.name}</h3>

          <p>{student.email}</p>

          <button onClick={() => editData(index)}>
            Edit
          </button>

          <button onClick={() => deleteData(index)}>
            Delete
          </button>

          <hr />

        </div>

      ))}

    </div>
  );
}

export default App;
