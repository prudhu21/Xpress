const API_URL = "http://localhost:5000/contacts";

export const getContacts = async () => {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error("Error fetching contacts:", error.message);
    throw error;
  }
};

export const addContact = async (contact) => {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact),
    });
    if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error("Error adding contact:", error.message);
    throw error;
  }
};

export const deleteContact = async (id) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok && res.status !== 204) throw new Error(`HTTP error! Status: ${res.status}`);
    return true;
  } catch (error) {
    console.error("Error deleting contact:", error.message);
    throw error;
  }
};
