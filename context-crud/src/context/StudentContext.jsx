import { createContext, useState } from "react";

export const studentContext = createContext()

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Hiren",
      age: 24,
      course: "React JS"
    },
    {
      id: 2,
      name: "Rahul",
      age: 22,
      course: "Python"
    }
  ]);

  const addStudent = (new_std) => {
    setStudents([...students, new_std])
  };

  const updateStudent = (id, updatedData) => {
    setStudents(
      students.map((s) => s.id == id ? { ...s, ...updatedData } : s)
    )
  }

  const deleteStudent = (id) => {

    setStudents(
      students.filter((student) => student.id !== id)
    );

  };
  return (
    <studentContext.Provider value={{ students, addStudent, updateStudent, deleteStudent }}>
      {children}
    </studentContext.Provider>
  )
}