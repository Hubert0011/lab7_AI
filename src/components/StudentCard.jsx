export default function StudentCard({
  student,
  selected,
  onSelect,
  onDelete,
  onToggleActive
}) {
  return (
    <article
      className={selected ? "student-card selected" : "student-card"}
      style={{
        border: selected ? "2px solid #2563eb" : "1px solid #ccc",
        padding: "12px",
        marginBottom: "10px",
        borderRadius: "6px"
      }}
    >
      <h2>{student.fullName}</h2>
      <p>{student.email}</p>
      <p>
        {student.city} — {student.fieldOfStudy}, rok {student.year}
      </p>

      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        <label>
          <input
            type="checkbox"
            checked={student.active}
            onChange={() => onToggleActive(student.id)}
          />{" "}
          Aktywny
        </label>

        <button type="button" onClick={() => onSelect(student.id)}>
          Wybierz
        </button>

        <button
          type="button"
          aria-label={`Usuń ${student.fullName}`}
          onClick={() => onDelete(student.id)}
        >
          Usuń
        </button>
      </div>
    </article>
  );
}