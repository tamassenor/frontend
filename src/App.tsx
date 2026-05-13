import { useEffect, useState } from "react";
import { getEvent, getEvents } from "./api";
import { LayoutRenderer } from "./components/LayoutRenderer";
import type { EventDetails, EventListItem } from "./types";
import "./styles.css";

export default function App() {
  const [events, setEvents] = useState<EventListItem[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<EventDetails | null>(null);
  const [error, setError] = useState<string | null>(null);

  const token = localStorage.getItem("eventflow_token") ?? undefined;

  useEffect(() => {
    getEvents()
      .then(setEvents)
      .catch((err) => setError(err.message));
  }, []);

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