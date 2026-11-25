export function filterAndSortStudents(students, query = "", fieldOfStudy = "") {
  const normalizedQuery = query.trim().toLowerCase();
  const normalizedField = fieldOfStudy.trim().toLowerCase();

  const filtered = students.filter((student) => {
    const matchesQuery =
      !normalizedQuery ||
      student.fullName.toLowerCase().includes(normalizedQuery);

    const matchesField =
      !normalizedField ||
      student.fieldOfStudy.toLowerCase() === normalizedField;

    return matchesQuery && matchesField;
  });

  return [...filtered].sort((a, b) =>
    a.fullName.localeCompare(b.fullName, "pl")
  );
}