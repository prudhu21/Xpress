import React from "react";
import ContactForm from "../components/ContactForm";
import ContactList from "../components/ContactList";

function Home() {
  return (
    <div className="container">
      <h1>📒 Contact Book</h1>
      <ContactForm />
      <ContactList />
    </div>
  );
}

export default Home;
