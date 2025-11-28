import "./App.css";

// Reusable Button Component
function Button({ text, color }) {
  return (
    <button className="btn" style={{ backgroundColor: color }}>
      {text}
    </button>
  );
}

// Reusable Input Component
function Input({ placeholder, borderColor }) {
  return (
    <input
      className="input"
      type="text"
      placeholder={placeholder}
      style={{ borderColor }}
    />
  );
}

// Reusable Card Component
function Card({ title, text, bg }) {
  return (
    <div className="card" style={{ backgroundColor: bg }}>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="container">
      <h1>Reusable UI Components Demo</h1>

      {/* Page One */}
      <h2>Page One</h2>
      <Input placeholder="Enter your name" borderColor="blue" />
      <Button text="Submit" color="green" />
      <Card
        title="Welcome"
        text="This is a reusable card component."
        bg="#ffe6e6"
      />

      <hr />

      {/* Page Two */}
      <h2>Page Two</h2>
      <Input placeholder="Search..." borderColor="purple" />
      <Button text="Click Me" color="red" />
      <Card
        title="Notification"
        text="Another reusable card example."
        bg="#e0ffff"
      />
    </div>
  );
}
