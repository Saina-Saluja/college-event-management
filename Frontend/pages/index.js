import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import API from "../services/api";

export default function Home() {

const router = useRouter();

const [events, setEvents] = useState([]);
const [role, setRole] = useState("");

useEffect(() => {


const token =
  localStorage.getItem("token");

if (!token) {
  router.push("/login");
  return;
}

setRole(
  localStorage.getItem("role")
);

loadEvents();

const registered =
  JSON.parse(
    localStorage.getItem(
      "registeredEvents"
    )
  ) || [];

registered.forEach((event) => {

  const eventDate =
    new Date(event.date).getTime();

  const now =
    new Date().getTime();

  const diff =
    eventDate - now;

  if (
    diff > 0 &&
    diff <= 86400000
  ) {
    alert(
      `Reminder: ${event.title} is tomorrow!`
    );
  }

});

}, []);

const loadEvents = async () => {

try {

  const res =
    await API.get("/events");

  setEvents(res.data);

} catch (error) {

  console.log(error);

}


};

const registerEvent = (event) => {


const existing =
  JSON.parse(
    localStorage.getItem(
      "registeredEvents"
    )
  ) || [];

existing.push(event);

localStorage.setItem(
  "registeredEvents",
  JSON.stringify(existing)
);

alert(
  "Registered Successfully"
);


};

const deleteEvent = async (id) => {


try {

  await API.delete(
    `/events/${id}`
  );

  loadEvents();

} catch (error) {

  alert(
    error.response?.data?.message
  );

}

};

return (
<div>

  <h2>
    All Events
  </h2>

  <div className="event-container">

    {events.map((e) => (

      <div
        key={e._id}
        className="event-card"
      >

        <h3>{e.title}</h3>

        <p>{e.description}</p>

        <p>{e.date}</p>

        <p>{e.location}</p>

        <p>
          ⏳ Days Left:
          {" "}
          {
            Math.ceil(
              (
                new Date(e.date) -
                new Date()
              ) /
              (1000 * 60 * 60 * 24)
            )
          }
        </p>

        <button
          onClick={() =>
            router.push(
              `/event/${e._id}`
            )
          }
        >
          View Details
        </button>

        <button
          onClick={() =>
            registerEvent(e)
          }
        >
          Register
        </button>

        {(role === "admin" ||
          role === "manager") && (

          <button
            onClick={() =>
              router.push(
                `/edit/${e._id}`
              )
            }
          >
            Edit
          </button>

        )}

        {role === "admin" && (

          <button
            className="delete-btn"
            onClick={() =>
              deleteEvent(e._id)
            }
          >
            Delete
          </button>

        )}

      </div>

    ))}

  </div>

</div>


);
}
