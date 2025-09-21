import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import { getContacts } from "./services/ContactService";
import { useEffect, useState } from "react";

function App() {
  const [contacts, setContacts] = useState([]);

  // fetch existing contacts from DB
  useEffect(() => {
    async function fetchData() {
      const data = await getContacts();
      setContacts(data.contacts || data);
    }
    fetchData();
  }, []);

  return (
    <div className="container mt-4">
      <ContactForm contacts={contacts} setContacts={setContacts} />
      <ContactList contacts={contacts} setContacts={setContacts} />
    </div>
  );
}

export default App;
