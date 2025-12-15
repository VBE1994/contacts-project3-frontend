import { useMemo, useState } from "react";

export default function ContactForm({ contact, onSubmit, onCancel }) {
  // Alkuarvot sen mukaan onko edit-moodi vai add-moodi
  const initialValues = useMemo(() => {
    return {
      name: contact?.name || "",
      email: contact?.email || "",
      phone: contact?.phone || "",
      tag: contact?.tag || "",
    };
  }, [contact]);

  const [form, setForm] = useState(initialValues);

  // Kun vaihtuu contact (Edit-nappia painettu), synkataan formi
  // ilman useEffect:setState -varoitusta:
  // käytetään key-remount -tekniikkaa AdminPage:ssa (kohta 2 alla)

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) return;

    onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      tag: form.tag.trim(),
    });

    // Tyhjennä formi add-modessa
    if (!contact) {
      setForm({ name: "", email: "", phone: "", tag: "" });
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="row">
        <label className="label">Name *</label>
        <input
          className="input"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
      </div>

      <div className="row">
        <label className="label">Email</label>
        <input
          className="input"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      <div className="row">
        <label className="label">Phone</label>
        <input
          className="input"
          name="phone"
          value={form.phone}
          onChange={handleChange}
        />
      </div>

      <div className="row">
        <label className="label">Tag (filter)</label>
        <input
          className="input"
          name="tag"
          value={form.tag}
          onChange={handleChange}
        />
      </div>

      <div className="actions">
        <button className="btn primary" type="submit">
          {contact ? "Save changes" : "Add contact"}
        </button>

        {contact ? (
          <button className="btn" type="button" onClick={onCancel}>
            Cancel edit
          </button>
        ) : null}
      </div>
    </form>
  );
}
