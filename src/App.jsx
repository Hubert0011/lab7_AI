import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StudentSummary from "./components/StudentSummary";
import StudentList from "./components/StudentList";
import StudentDetails from "./components/StudentDetails";
import StudentForm from "./components/StudentForm";
import StudentFilters from "./components/StudentFilters";
import initialStudents from "./data/initialStudents";
import { filterStudents } from "./utils/studentFilters";

export default function App() {
  const [students, setStudents] = useState(initialStudents);

  const [selectedId, setSelectedId] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [fieldOfStudy, setFieldOfStudy] = useState("");
  const [sort, setSort] = useState("fullName");
  const [order, setOrder] = useState("asc");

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
    setIsFormOpen(false);
  }

  function deleteStudent(id) {
    setStudents((current) => current.filter((student) => student.id !== id));
    setSelectedId((current) => (current === id ? null : current));
  }

  function toggleActive(id) {
    setStudents((current) =>
      current.map((student) =>
        student.id === id ? { ...student, active: !student.active } : student
      )
    );
  }

  const visibleStudents = filterStudents(students, {
    searchQuery,
    fieldOfStudy,
    sort,
    order
  });

  const activeCount = students.filter((student) => student.active).length;
  const selectedStudent = students.find((s) => s.id === selectedId) ?? null;
  const existingEmails = students.map((s) => s.email.toLowerCase());
  const availableFields = [...new Set(students.map((s) => s.fieldOfStudy))];

  return (
    <>
      <Header title="Panel studentów" />
      <main>
        <StudentSummary
          total={students.length}
          active={activeCount}
          filtered={visibleStudents.length}
        />

        <div>
          <button type="button" onClick={() => setIsFormOpen((open) => !open)}>
            {isFormOpen ? "Ukryj formularz" : "Dodaj nowego studenta"}
          </button>
        </div>

        {isFormOpen && (
          <StudentForm onAdd={addStudent} existingEmails={existingEmails} />
        )}

        <StudentFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          fieldOfStudy={fieldOfStudy}
          onFieldChange={setFieldOfStudy}
          sort={sort}
          onSortChange={setSort}
          order={order}
          onOrderChange={setOrder}
          availableFields={availableFields}
        />

        <StudentDetails
          student={selectedStudent}
          onClose={() => setSelectedId(null)}
        />

        <StudentList
          students={visibleStudents}
          totalCount={students.length}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onDelete={deleteStudent}
          onToggleActive={toggleActive}
        />
      </main>
      <Footer />
    </>
  );
}