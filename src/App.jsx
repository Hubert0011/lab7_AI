import Header from "./components/Header";
import Footer from "./components/Footer";
import StudentSummary from "./components/StudentSummary";
import StudentList from "./components/StudentList";
import initialStudents from "./data/initialStudents";
import { filterAndSortStudents } from "./utils/studentFilters";

const query = "jan nowak";
const fieldOfStudy = "informatyka";

export default function App() {
  const visibleStudents = filterAndSortStudents(
    initialStudents,
    query,
    fieldOfStudy
  );

  const activeCount = initialStudents.filter((s) => s.active).length;

  return (
    <>
      <Header title="Panel studentów" />
      <p>studenci</p>
      <main>
        <StudentSummary
          total={initialStudents.length}
          active={activeCount}
        />
        <StudentList
          students={visibleStudents}
          totalCount={initialStudents.length}
        />
      </main>
      <Footer />
    </>
  );
}