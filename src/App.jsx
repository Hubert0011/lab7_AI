import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, NavLink, Navigate } from "react-router";
import Header from "./components/Header";
import StudentsPage from "./pages/StudentsPage";
import StudentDetailsPage from "./pages/StudentDetailsPage";
import NotFoundPage from "./pages/NotFoundPage";
import initialStudents from "./data/initialStudents";
import "./App.css";

const STORAGE_KEY = "lab7.students";

function loadStudents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return initialStudents;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : initialStudents;
  } catch (error) {
    console.error("Nie udało się odczytać danych:", error);
    return initialStudents;
  }
}

export default function App() {
  const [students, setStudents] = useState(loadStudents);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    document.title = `Panel studentów (${students.length})`;
  }, [students.length]);

  function addStudent(data) {
    setStudents((current) => [
      ...current,
      {
        ...data,
        id: Math.max(0, ...current.map((s) => s.id)) + 1,
        active: true,
        createdAt: new Date().toISOString()
      }
    ]);
  }

  function deleteStudent(id) {
    setStudents((current) => current.filter((student) => student.id !== id));
  }

  function toggleActive(id) {
    setStudents((current) =>
      current.map((student) =>
        student.id === id ? { ...student, active: !student.active } : student
      )
    );
  }

  function resetStudents() {
    setStudents(initialStudents);
  }

  return (
    <BrowserRouter>
      <div className="app-container">
        <Header
          title="Panel studentów"
          subtitle="Aplikacja laboratoryjna React — routing po stronie klienta"
        />

        <nav style={{ marginBottom: "20px" }}>
          <NavLink to="/students">Studenci</NavLink>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/students" replace />} />
            <Route
              path="/students"
              element={
                <StudentsPage
                  students={students}
                  onAdd={addStudent}
                  onDelete={deleteStudent}
                  onToggleActive={toggleActive}
                  onReset={resetStudents}
                />
              }
            />
            <Route
              path="/students/:id"
              element={<StudentDetailsPage students={students} />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}