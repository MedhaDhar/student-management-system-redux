import { useSelector } from "react-redux";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

function App() {
  const students = useSelector((state) => state.students.students);

  return (
    <div className="container">
      <h1>🎓 Student Management System</h1>

      <div className="stats">
        <h3>Total Students: {students.length}</h3>
      </div>

      <StudentForm />

      <StudentList />
    </div>
  );
}

export default App;