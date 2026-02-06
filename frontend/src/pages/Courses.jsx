import axios from "axios";
import { useEffect, useState } from "react";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");

  const token = localStorage.getItem("token");

  const fetchCourses = async () => {
    const res = await axios.get("http://localhost:5000/courses", {
      headers: { Authorization: token }
    });
    setCourses(res.data);
  };

  const addCourse = async () => {
    if (!title || !description || !duration) return;

    await axios.post(
      "http://localhost:5000/courses",
      { title, description, duration },
      { headers: { Authorization: token } }
    );

    setTitle("");
    setDescription("");
    setDuration("");
    fetchCourses();
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <div className="page">
      <h2>Courses</h2>

      <div className="course-form">
        <input
          placeholder="Course Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
        <input
          placeholder="Duration (e.g. 6 weeks)"
          value={duration}
          onChange={e => setDuration(e.target.value)}
        />
        <button onClick={addCourse}>Add Course</button>
      </div>

      <div className="course-list">
        {courses.map(course => (
          <div className="course-item" key={course._id}>
            <h4>{course.title}</h4>
            <p>{course.description}</p>
            <small>Duration: {course.duration}</small>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
