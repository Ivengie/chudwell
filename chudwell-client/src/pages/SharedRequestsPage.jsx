import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { API_BASE_URL } from "../api.js";

export default function SharedRequestsPage() {
  const { token } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/writer/reader-requests`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load requests.");
      setRequests(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { refresh(); }, [refresh]);

  async function updateStatus(id, status) {
    setBusyId(id);
    setError("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/writer/reader-requests/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not update request.");
      await refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="page-view active" style={{ maxWidth: 900, margin: "30px auto" }}>
      <h1 style={{ fontFamily: "Playfair Display" }}>Reader requests</h1>
      <button className="btn-primary" style={{ width: "auto", padding: "8px 16px" }} onClick={refresh} disabled={loading}>
        Refresh
      </button>
      {loading && <p>Loading requests...</p>}
      {error && <p role="alert" style={{ color: "#b11f1f" }}>{error}</p>}
      {!loading && !error && requests.length === 0 && <p>No reader requests yet.</p>}
      {!loading && requests.map((item) => (
        <article key={item.id} style={{ border: "1px solid var(--line)", borderRadius: 8, padding: 16, marginTop: 12, background: "var(--card)" }}>
          <strong>#{item.id}: {item.bookTitle}</strong>
          <p>{item.requestText}</p>
          <p>From @{item.username} - Status: {item.status}</p>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn-primary" disabled={busyId !== null || item.status !== "pending"} onClick={() => updateStatus(item.id, "approved")}>Approve</button>
            <button className="btn-primary" style={{ background: "#b11f1f" }} disabled={busyId !== null || item.status !== "pending"} onClick={() => updateStatus(item.id, "rejected")}>Reject</button>
          </div>
        </article>
      ))}
    </section>
  );
}
