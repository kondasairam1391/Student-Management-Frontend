import { useEffect, useState } from "react";
import StudentForm from "./StudentForm";
import StudentList from "./StudentList";
import { getStudents, addStudent, updateStudent, deleteStudent } from "./api";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);

  useEffect(() => {
    getStudents().then(setStudents);
  }, []);

  const submit = async (student) => {
    if (student.id) {
      await updateStudent(student.id, student);
    } else {
      await addStudent(student);
    }
    setStudents(await getStudents());
    setSelectedStudent(null);
  };

  const remove = async (id) => {
    await deleteStudent(id);
    setStudents(await getStudents());
  };

  return (
    <div className="app-container">
      <StudentForm
        key={selectedStudent?.id || "new"}
        selectedStudent={selectedStudent}
        onSubmit={submit}
      />
      <StudentList
        students={students}
        onEdit={setSelectedStudent}
        onDelete={remove}
      />
    </div>
  );
}

export default App;
