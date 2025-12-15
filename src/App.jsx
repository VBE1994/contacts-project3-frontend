import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import ContactsPage from "./pages/ContactsPage";
import AdminPage from "./pages/AdminPage";
import "./index.css";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<ContactsPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
