export default function StudentDetails({ student, onClose }) {
  if (!student) {
    return (
      <aside style={{ padding: "12px", border: "1px dashed #aaa", marginBottom: "16px" }}>
        <p>Wybierz studenta z listy, aby zobaczyć jego szczegóły.</p>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Szczegóły studenta"
      style={{
        padding: "16px",
        border: "1px solid #2563eb",
        borderRadius: "6px",
        marginBottom: "16px"
      }}
    >
      <h2>Szczegóły: {student.fullName}</h2>
      <p><strong>ID:</strong> {student.id}</p>
      <p><strong>E-mail:</strong> {student.email}</p>
      <p><strong>Miasto:</strong> {student.city}</p>
      <p><strong>Kierunek:</strong> {student.fieldOfStudy}</p>
      <p><strong>Rok studiów:</strong> {student.year}</p>
      <p><strong>Status:</strong> {student.active ? "Aktywny" : "Nieaktywny"}</p>
      <p><strong>Data utworzenia:</strong> {new Date(student.createdAt).toLocaleString("pl-PL")}</p>
      <button type="button" onClick={onClose}>
        Zamknij podgląd
      </button>
    </aside>
  );
}