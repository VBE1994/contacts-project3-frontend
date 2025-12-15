import { useEffect, useState } from "react";
import ContactCard from "../components/ContactCard";
import ContactForm from "../components/ContactForm";
import {
  createContact,
  deleteContact,
  fetchContacts,
  getId,
  updateContact,
} from "../services/api";

export default function AdminPage() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [editing, setEditing] = useState(null); // contact object or null

  // Load all contacts (GET)
  async function load() {
    try {
      setLoading(true);
      setErrorMsg("");

      const data = await fetchContacts();

      // Backend can return either an array OR { contacts: [...] }
      const list = Array.isArray(data) ? data : data?.contacts || [];
      setContacts(list);
    } catch (err) {
      setErrorMsg(err.message || "Failed to load contacts.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  // POST
  async function handleAdd(payload) {
    try {
      setErrorMsg("");
      await createContact(payload);
      await load();
    } catch (err) {
      setErrorMsg(err.message || "Create failed.");
    }
  }

  // PUT
  async function handleSave(payload) {
    try {
      setErrorMsg("");
      const id = getId(editing);
      await updateContact(id, payload);
      setEditing(null);
      await load();
    } catch (err) {
      setErrorMsg(err.message || "Update failed.");
    }
  }

  // DELETE
  async function handleDelete(id) {
    const ok = window.confirm("Delete this contact?");
    if (!ok) return;

    try {
      setErrorMsg("");
      await deleteContact(id);
      await load();
    } catch (err) {
      setErrorMsg(err.message || "Delete failed.");
    }
  }

  return (
    <section>
      <h2>Admin</h2>
      <p className="muted">Add, edit and delete contacts (CRUD via Project 2 API).</p>

      {errorMsg && (
        <div className="error">
          <p>
            <strong>Error:</strong> {errorMsg}
          </p>
        </div>
      )}

      {loading ? (
        <p className="info">Loading...</p>
      ) : (
        <>
          <div className="panel">
            <h3>{editing ? "Edit contact" : "Add new contact"}</h3>

            {/* IMPORTANT:
                key forces ContactForm to remount when you select a different contact to edit.
                This avoids the ESLint warning about setState inside useEffect. */}
            <ContactForm
              key={editing ? getId(editing) : "new"}
              contact={editing}
              onSubmit={editing ? handleSave : handleAdd}
              onCancel={() => setEditing(null)}
            />
          </div>

          <h3>Manage contacts</h3>

          <div className="grid">
            {contacts.map((c, idx) => (
              <ContactCard
                key={getId(c) || idx}
                contact={c}
                showActions={true}
                onEdit={setEditing}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
