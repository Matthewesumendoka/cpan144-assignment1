// This component displays the navigation menu for the application
export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Student Helper App</h2>

      <div>
        <a href="#tasks">Tasks</a>
        <a href="#mood">Mood</a>
      </div>
    </nav>
  );
}