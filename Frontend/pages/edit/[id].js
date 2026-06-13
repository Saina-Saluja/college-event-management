import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import API from "../../services/api";

export default function EditEvent() {
  const router = useRouter();
  const { id } = router.query;

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: ""
  });

  useEffect(() => {
    if (!id) return;

    const load = async () => {
      const res = await API.get("/events");
      const data = res.data.find(e => e._id === id);
      if (data) setForm(data);
    };

    load();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    await API.put(`/events/${id}`, form);

    router.push("/");
  };

  return (
    <form onSubmit={handleUpdate}>
      <input value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })} />

      <input value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })} />

      <input type="date" value={form.date}
        onChange={e => setForm({ ...form, date: e.target.value })} />

      <input value={form.location}
        onChange={e => setForm({ ...form, location: e.target.value })} />

      <button>Update Event</button>
    </form>
  );
}