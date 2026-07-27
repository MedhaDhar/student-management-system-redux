import { useDispatch } from "react-redux";
import { deleteStudent, updateStudent } from "../features/studentSlice";

function StudentCard({ student }) {
  const dispatch = useDispatch();

  const handleEdit = () => {
    const updatedName = prompt("Enter Name", student.name);
    const updatedRoll = prompt("Enter Roll Number", student.roll);
    const updatedCourse = prompt("Enter Course", student.course);
    const updatedEmail = prompt("Enter Email", student.email);

    if (
      !updatedName ||
      !updatedRoll ||
      !updatedCourse ||
      !updatedEmail
    )
      return;

    dispatch(
      updateStudent({
        id: student.id,
        name: updatedName,
        roll: updatedRoll,
        course: updatedCourse,
        email: updatedEmail,
      })
    );
  };

  return (
    <div className="student-card">
      <div className="student-header">
  <div className="avatar">
    {student.name.charAt(0).toUpperCase()}
  </div>

  <div>
    <h3>{student.name}</h3>
    <p className="course">{student.course}</p>
  </div>
</div>

      <p><strong>Roll:</strong> {student.roll}</p>
      {/* <p><strong>Course:</strong> {student.course}</p> */}
      <p><strong>Email:</strong> {student.email}</p>

      <div className="card-buttons">
        <button className="edit-btn" onClick={handleEdit}>
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => dispatch(deleteStudent(student.id))}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default StudentCard;