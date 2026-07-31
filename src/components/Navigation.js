import Link from "next/link";

export default function Navigation() {
    return (
        <header className="bg-gray-100  py-4 shadow">
            <nav>
                <ul className="flex gap-4">
                    <li>
                        <Link href="/">Home</Link>
                    </li>
                    <li>
                        <Link href="/about">About</Link>
                    </li>
                    <li>
                        <Link href="/courses">Courses</Link>
                    </li>
                    <li>
                        <Link href="/about/team">Our Team</Link>
                    </li>
                    <li>
                        <Link href="/contact">Contacts</Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}
