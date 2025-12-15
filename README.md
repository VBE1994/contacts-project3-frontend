# Project 3 – React Front-End for Project 2 REST API (Contacts)

This is my Project 3 submission: a React (Vite) frontend that consumes my existing Project 2 REST API.
The React app does NOT connect directly to any database — all data is loaded and modified through the backend API.

## Live Backend (Project 2)
- Backend base URL: https://contactsproject2.onrender.com
- Contacts API path: /api/contacts

## Features (Project Requirements)

### React Framework
- Built with React using functional components and hooks (useState, useEffect)

### Views / Routes
- `/` Contacts view (list + search + tag filter)
- `/admin` Admin view (create, edit, delete)

### Reusable Components
- `Layout` (navigation + layout)
- `SearchBar` (search input)
- `ContactCard` (card UI for a contact)
- `ContactForm` (form used for create/edit)

### Data Loading
- Contacts are fetched when the app loads (useEffect)
- UI updates automatically after CRUD actions

### Search & Filtering
- Text search by name/email/phone
- Tag dropdown filter

### REST API Integration (CRUD)
- GET: load all contacts
- POST: create a new contact
- PUT: update an existing contact
- DELETE: delete a contact

### Loading & Error States
- Shows a loading message while fetching data
- Shows a user-friendly error message if a request fails

### Styling & Responsiveness
- Responsive layout using CSS (works on laptop and narrower screens)

## Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=https://contactsproject2.onrender.com
VITE_CONTACTS_PATH=/api/contacts
