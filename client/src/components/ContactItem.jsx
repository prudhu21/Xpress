import React from "react";

function ContactItem({ contact, onDelete }) {
  return (
    <li>
      <span>
        {contact.name} - {contact.email} - {contact.phone}
      </span>
      <button onClick={() => onDelete(contact._id)}>Delete</button>
    </li>
  );
}

export default ContactItem;
