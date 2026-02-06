import axios from "axios";
import { useEffect, useState } from "react";

const Lessons = () => {
  const [lessons, setLessons] = useState([]);
  const [title, setTitle] = useState("");

  const token = localStorage.getItem("token");

  const fetchLessons = async () => {
    const res = await axios.get("http://localhost:5000/lessons", {
      headers: { Authorization: token }
    });
    setLessons(res.data);
  };

  const addLesson = async () => {
    if (!title) return;

    await axios.post(
      "http://localhost:5000/lessons",
      { title },
      { headers: { Authorization: token } }
    );

    setTitle("");
    fetchLessons();
  };

  const markCompleted = async (id) => {
    await axios.put(
      `http://localhost:5000/lessons/${id}`,
      { status: "completed" },
      { headers: { Authorization: token } }
    );
    fetchLessons();
  };

  useEffect(() => {
    fetchLessons();
  }, []);

  return (
    <div className="page">
      <h2>Lessons</h2>

      <div className="course-form">
        <input
          placeholder="Lesson Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <button onClick={addLesson}>Add Lesson</button>
      </div>

      {lessons.map(lesson => (
        <div
          key={lesson._id}
          className={`lesson-item ${
            lesson.status === "completed" ? "completed" : ""
          }`}
        >
          <div>
            <strong>{lesson.title}</strong>
            <p>Status: {lesson.status}</p>
          </div>

          {lesson.status !== "completed" && (
            <button onClick={() => markCompleted(lesson._id)}>
              Mark Completed
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default Lessons;
