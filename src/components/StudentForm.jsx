import { useState } from "react";
import { useDispatch } from "react-redux";
import { addStudent } from "../features/studentSlice";

function StudentForm() {
  const dispatch = useDispatch();

  const [student, setStudent] = useState({
    name: "",
    roll: "",
    course: "",
    email: "",
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !student.name ||
      !student.roll ||
      !student.course ||
      !student.email
    ) {
      alert("Please fill all fields");
      return;
    }

    dispatch(
      addStudent({
        id: Date.now(),
        ...student,
      })
    );

    setStudent({
      name: "",
      roll: "",
      course: "",
      email: "",
    });
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Student Name"
        value={student.name}
        onChange={handleChange}
      />

      <input
        type="text"
        name="roll"
        placeholder="Roll Number"
        value={student.roll}
        onChange={handleChange}
      />

      <input
        type="text"
        name="course"
        placeholder="Course"
        value={student.course}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={student.email}
        onChange={handleChange}
      />

      <button type="submit">Add Student</button>
    </form>
  );
}

export default StudentForm;