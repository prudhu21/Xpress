import { useState } from "react";
import { addContact } from "../services/ContactService";

export default function ContactForm({ onContactAdded }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState(""); // optional field
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validateEmail = (email) => {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!name.trim()) {
      setError("Name is required");
      return;
    }
    if (!email.trim() || !validateEmail(email)) {
      setError("Valid email is required");
      return;
    }

    setLoading(true);
    try {
      const newContact = { name, email, phone };
      await addContact(newContact);
      // Clear form
      setName("");
      setEmail("");
      setPhone("");
      // Notify parent to refresh list
      onContactAdded();
    } catch (err) {
      console.error("Failed to add contact:", err.message);
      setError("Failed to add contact. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h2>Add Contact</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={fieldStyle}>
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
          required
        />
      </div>

      <div style={fieldStyle}>
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
          required
        />
      </div>

      <div style={fieldStyle}>
        <label>Phone:</label>
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter phone (optional)"
        />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? "Adding..." : "Add Contact"}
      </button>
    </form>
  );
}

// Inline styles for simplicity
const formStyle = {
  maxWidth: "400px",
  margin: "20px auto",
  padding: "20px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  backgroundColor: "#f9f9f9",
};

const fieldStyle = {
  marginBottom: "15px",
  display: "flex",
  flexDirection: "column",
};
