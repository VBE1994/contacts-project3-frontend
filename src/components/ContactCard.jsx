import { getId } from "../services/api";

export default function ContactCard({ contact, onEdit, onDelete, showActions = false }) {
  const id = getId(contact);

  return (
    <div className="card">
      <div className="cardBody">
        <h3 className="cardTitle">{contact.name || "Unnamed"}</h3>
        <p className="muted">{contact.email || "No email"}</p>
        <p className="muted">{contact.phone || "No phone"}</p>
        {contact.tag ? <span className="pill">{contact.tag}</span> : null}
      </div>

      {showActions && (
        <div className="cardActions">
          <button className="btn" onClick={() => onEdit(contact)}>Edit</button>
          <button className="btn danger" onClick={() => onDelete(id)}>Delete</button>
        </div>
      )}
    </div>
  );
}
