import { useEffect, useMemo, useState } from "react";
import ContactCard from "../components/ContactCard";
import SearchBar from "../components/SearchBar";
import { fetchContacts } from "../services/api";

export default function ContactsPage() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const [search, setSearch] = useState("");
  const [tagFilter, setTagFilter] = useState("all");

  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        setLoading(true);
        setErrorMsg("");

        const data = await fetchContacts();
        const list = Array.isArray(data) ? data : data?.contacts || [];

        if (isMounted) setContacts(list);
      } catch (err) {
        if (isMounted) setErrorMsg(err.message || "Failed to load contacts.");
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    load();
    return () => {
      isMounted = false;
    };
  }, []);

  const tagOptions = useMemo(() => {
    const tags = new Set();
    contacts.forEach((c) => {
      if (c.tag) tags.add(c.tag);
    });
    return ["all", ...Array.from(tags)];
  }, [contacts]);

  const filtered = useMemo(() => {
    const s = search.toLowerCase().trim();

    return contacts.filter((c) => {
      const matchesSearch =
        !s ||
        (c.name || "").toLowerCase().includes(s) ||
        (c.email || "").toLowerCase().includes(s) ||
        (c.phone || "").toLowerCase().includes(s);

      const matchesTag = tagFilter === "all" || (c.tag || "") === tagFilter;

      return matchesSearch && matchesTag;
    });
  }, [contacts, search, tagFilter]);

  return (
    <section>
      <h2>All contacts</h2>

      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name, email, phone..." />

        <select className="input" value={tagFilter} onChange={(e) => setTagFilter(e.target.value)}>
          {tagOptions.map((t) => (
            <option key={t} value={t}>
              {t === "all" ? "All tags" : t}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="info">Loading contacts...</p>}

      {!loading && errorMsg && (
        <div className="error">
          <p><strong>Error:</strong> {errorMsg}</p>
          <p className="muted">
            Check <code>VITE_CONTACTS_PATH</code> in .env (the API route might be different).
          </p>
        </div>
      )}

      {!loading && !errorMsg && (
        <>
          <p className="muted">Showing {filtered.length} / {contacts.length}</p>

          <div className="grid">
            {filtered.map((c, idx) => (
              <ContactCard key={(c._id || c.id || idx)} contact={c} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
