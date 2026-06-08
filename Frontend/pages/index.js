import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import API from "../services/api";

export default function Home() {
  const router = useRouter();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    loadEvents();
  }, []);

  const loadEvents = async () => {
    const res = await API.get("/events");
    setEvents(res.data);
  };

  const deleteEvent = async (id) => {
    await API.delete(`/events/${id}`);
    loadEvents();
  };

  return (
    <div>
      <h2>All Events</h2>

      <div className="event-container">
        {events.map((e) => (
          <div key={e._id} className="event-card">
            <h3>{e.title}</h3>
            <p>{e.description}</p>
            <p>{e.date}</p>
            <p>{e.location}</p>

            <button onClick={() => deleteEvent(e._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}