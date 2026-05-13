import { useEffect, useState } from "react";
import { getEvent, getEvents } from "./api";
import { LayoutRenderer } from "./components/LayoutRenderer";
import { LoginPanel } from "./components/LoginPanel";
import type { AuthUser, EventDetails, EventListItem } from "./types";
import "./styles.css";

const TOKEN_STORAGE_KEY = "eventflow_token";
const USER_STORAGE_KEY = "eventflow_user";

function loadStoredUser(): AuthUser | null {
  const value = localStorage.getItem(USER_STORAGE_KEY);

  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value) as AuthUser;
  } catch {
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    return null;
  }
}

export default function App() {
  const [events, setEvents] = useState<EventListItem[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<EventDetails | null>(null);
  const [user, setUser] = useState<AuthUser | null>(() => loadStoredUser());
  const [error, setError] = useState<string | null>(null);

  const token = localStorage.getItem(TOKEN_STORAGE_KEY) ?? undefined;

  useEffect(() => {
    getEvents()
      .then(setEvents)
      .catch((err) => setError(err.message));
  }, []);

  function handleLogin(token: string, user: AuthUser) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    setUser(user);
    setError(null);
  }

  function handleLogout() {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    setUser(null);
    setSelectedEvent(null);
  }

  async function openEvent(slug: string) {
    setError(null);

    try {
      const event = await getEvent(slug, token);
      setSelectedEvent(event);
    } catch (err) {
      setSelectedEvent(null);
      setError(err instanceof Error ? err.message : "Unknown error");
    }
  }

  return (
    <main className="page">
      <header className="hero">
        <h1>EventFlow</h1>
        <p>Dynamic, template-driven event pages.</p>
      </header>

      <LoginPanel user={user} onLogin={handleLogin} onLogout={handleLogout} />

      <section>
        <h2>Current events</h2>

        <div className="event-list">
          {events.map((event) => (
            <article key={event.id} className="event-card">
              <h3>{event.title}</h3>
              <p>{event.subtitle}</p>
              <p>
                {event.date} · {event.city}
              </p>

              {event.isVipOnly && <span className="badge">VIP only</span>}

              <button onClick={() => openEvent(event.slug)}>View details</button>
            </article>
          ))}
        </div>
      </section>

      {error && <p className="error">{error}</p>}

      {selectedEvent && (
        <section className="event-details">
          <h1>{selectedEvent.title}</h1>
          <p>{selectedEvent.description}</p>
          <p>
            {selectedEvent.location.venue}, {selectedEvent.location.city}
          </p>

          {selectedEvent.layout.components.map((component) => (
            <LayoutRenderer key={component.id} component={component} />
          ))}
        </section>
      )}
    </main>
  );
}