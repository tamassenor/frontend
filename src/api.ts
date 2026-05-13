import type { EventDetails, EventListItem } from "./types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000";

export async function getEvents(): Promise<EventListItem[]> {
    const response = await fetch(`${API_BASE_URL}/api/events`);

    if (!response.ok) {
        throw new Error("Failed to load events");
    }

    return response.json();
}

export async function getEvent(slug: string, token?: string): Promise<EventDetails> {
    const response = await fetch(`${API_BASE_URL}/api/events/${slug}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
    });

    if (response.status === 401) {
        throw new Error("This event requires login.");
    }

    if (response.status === 403) {
        throw new Error("This event is available only for VIP users.");
    }

    if (!response.ok) {
        throw new Error("Failed to load event.");
    }

    return response.json();
}