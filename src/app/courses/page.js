// Server component: fetch data directly.
async function getCourses() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        next: { revalidate: 60 }, // regenerate the page every 60 seconds. This is similar to the ISR (Incremental Static Regeneration) in the old one.
        // - Data stale for 60 second. then refetch the data and re-render the page.
        // Revalidate the page periodically.
        // update from the static files.

        // cache: 'force-cache' // SSG- Static Site Generation // This is also same as the getStaticProps in the old one
    });

    if (!res.ok) {
        throw new Error("Failed to fetch courses");
    }

    return res.json();
}

// cache: 'force-cache' = this is the default behavior of the fetch in the server component. It will cache the data and will not re-fetch it on every request. It will only re-fetch the data if the cache is invalidated. This is similar to the getStaticProps in the old one.

// cache: 'no-store' = this will fetch the data on every request. This is similar to the getServerSideProps in the old one.

export default async function CoursesPage() {
    const courses = await getCourses();

    return (
        <section className="max-w-3xl mx-auto p-8">
            <h1 className="text-2xl font-semibold mb-6">Available Courses</h1>

            <ul className="space-y-4">
                {courses.map((course) => (
                    <li key={course.id} className="p-4 border rounded shadow-sm hover:shadow-md transition-shadow">
                        <h2 className="text-xl font-semibold">{course.title}</h2>
                        <p className="text-gray-700">{course.body}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}