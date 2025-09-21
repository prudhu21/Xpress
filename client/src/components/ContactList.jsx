import React, { useEffect, useState } from "react";
import { getContacts, deleteContact } from "../services/contactService";

function ContactList() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getContacts();
        setContacts(data.contacts || data); // handle both {contacts: []} and []
      } catch (err) {
        console.error("Failed to fetch contacts:", err);
      }
    }
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteContact(id);
      setContacts(contacts.filter((c) => c._id !== id));
    } catch (err) {
      console.error("Failed to delete contact:", err);
    }
  };

  return (
    <div className="mt-4">
      <h2>Saved Contacts</h2>
      {Array.isArray(contacts) && contacts.length > 0 ? (
        <div className="table-responsive">
          <table className="table table-striped table-bordered">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact) => (
                <tr key={contact._id}>
                  <td>{contact.name}</td>
                  <td>{contact.email}</td>
                  <td>{contact.phone}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(contact._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No contacts yet</p>
      )}
    </div>
  );
}

export default ContactList;
