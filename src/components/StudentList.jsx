import { useState } from "react";
import { useSelector } from "react-redux";
import StudentCard from "./StudentCard";

function StudentList() {
  const students = useSelector((state) => state.students.students);

  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <input
        className="search-box"
        type="text"
        placeholder="🔍 Search Student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredStudents.length === 0 ? (
        <p className="empty">No students found.</p>
      ) : (
        <div className="student-list">
          {filteredStudents.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      )}
    </>
  );
}

export default StudentList;