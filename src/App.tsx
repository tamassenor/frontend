import { useEffect, useState } from "react";
import { getEvents } from "./api";
import type { EventListItem } from "./types";
import "./styles.css";

export default function App() {
  const [events, setEvents] = useState<EventListItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getEvents()
      .then(setEvents)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <main className="page">
      <header className="hero">
        <h1>EventFlow</h1>
        <p>Dynamic, template-driven event pages.</p>
      </header>

      <section>
        <h2>Current events</h2>

        {error && <p className="error">{error}</p>}

        <div className="event-list">
          {events.map((event) => (
            <article key={event.id} className="event-card">
              <h3>{event.title}</h3>
              <p>{event.subtitle}</p>
              <p>
                {event.date} · {event.city}
              </p>
              {event.isVipOnly && <span className="badge">VIP only</span>}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}