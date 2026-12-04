import React from "react";
import { useContext } from "react";
import { studentContext } from "../context/StudentContext";
import { useState } from "react";
function Student() {
  const { students, addStudent, updateStudent, deleteStudent } = useContext(studentContext);

  const [name, setName] = useState();
  const [age, setAge] = useState();
  const [course, setCourse] = useState();
  const [editId, setEditId] = useState(null);

  const handleSubmit = e => {
    e.preventDefault();

    const studentData = {
      name,
      age,
      course,
    };

    if (editId) {
      updateStudent(editId, studentData);

      setEditId(null);
    } else {
      addStudent({
        id: Date.now(),
        ...studentData,
      });
    }

    setName("");
    setAge("");
    setCourse("");
  };
  const handleEdit = student => {
    setEditId(student.id);
    setName(student.name);
    setAge(student.age);
    setCourse(student.course);
  };
  return (
    <div>
      <h2>Student List</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={e => setAge(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={e => setCourse(e.target.value)}
        />

        <button type="submit">Add Student</button>
      </form>
      {students.map(student => (
        <div key={student.id}>
          <h3>{student.name}</h3>
          <p>Age: {student.age}</p>
          <p>Course: {student.course}</p>
          <button onClick={() => handleEdit(student)}>Edit</button>
          <button onClick={() => deleteStudent(student.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Student;
