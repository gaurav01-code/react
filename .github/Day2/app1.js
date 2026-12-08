function CourseList({ courses }) {
    if (courses.length === 0) {
        return <p>No courses available.</p>;
    }

    return (
        <ul>
            {courses.map((course) => (
                <li key={course.id}>
                    <h2>{course.title}</h2>
                    <p>Duration: {course.duration}</p>
                    <p>Level: {course.level}</p>
                </li>
            ))}
        </ul>
    );
}

const courses = [
    { id: 1, title: "HTML & CSS", duration: "4 weeks", level: "Beginner" },
    { id: 2, title: "React", duration: "6 weeks", level: "Intermediate" }
];

ReactDOM.createRoot(document.getElementById("root")).render(
    <CourseList courses={courses} />
);