import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import API from "../services/api";

export default function CreateEvent() {

  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: ""
  });

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (!role || role === "user") {
      router.push("/");
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/events", form);

    router.push("/");
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        placeholder="Title"
        onChange={(e) =>
          setForm({ ...form, title: e.target.value })
        }
      />

      <input
        placeholder="Description"
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />

      <input
        type="date"
        onChange={(e) =>
          setForm({ ...form, date: e.target.value })
        }
      />

      <input
        placeholder="Location"
        onChange={(e) =>
          setForm({ ...form, location: e.target.value })
        }
      />

      <button>Create Event</button>

    </form>
  );
}