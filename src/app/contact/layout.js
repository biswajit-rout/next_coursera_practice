
// This is a nested layout which is rendered as part of contact route
export default function ContactLayout({ children }) {
    return (
        <div className="flex flex-col bg-blue-50">
            {/* Section-specific header */}
            <header className="bg-blue-200 p-4 text-center font-semibold shadow">
                <h2>Contact Us Section</h2>
            </header>

            {/* Page content */}
            <main className="flex-grow p-6">{children}</main>
        </div>
    );
}
