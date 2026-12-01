/**
 * shows the courses the user has added, total credits,
 * a remove button per course, and an overload warning.
 */
function ScheduleSummary({ selectedCourses, onRemoveCourse }) {
  const totalCredits = selectedCourses.reduce(
    (sum, course) => sum + course.credits,
    0,
  );

  return (
    <section>
      <h2>My Schedule</h2>

      {selectedCourses.length === 0 ? (
        <p>No courses selected yet.</p>
      ) : (
        <>
          <ul>
            {selectedCourses.map((course) => (
              <li key={course.id}>
                <span>
                  {course.code} - {course.title} ({course.credits} cr)
                </span>
                <button onClick={() => onRemoveCourse(course.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <p>Total Credits: {totalCredits}</p>

          {totalCredits > 16 && (
            <p>Warning: Credit overload (exceeds 16 credits).</p>
          )}
        </>
      )}
    </section>
  );
}

export default ScheduleSummary;
