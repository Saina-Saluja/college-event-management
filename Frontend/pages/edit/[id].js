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

      try {

        const res =
          await API.get("/events");

        const data =
          res.data.find(
            (e) => e._id === id
          );

        if (data) {
          setForm(data);
        }

      } catch (err) {
        console.log(err);
      }

    };

    load();

  }, [id]);

  const handleUpdate = async (e) => {

    e.preventDefault();

    try {

      await API.put(
        `/events/${id}`,
        form
      );

      alert(
        "Event Updated Successfully"
      );

      router.push("/");

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <form onSubmit={handleUpdate}>

      <h2>
        Edit Event
      </h2>

      <input
        value={form.title}
        placeholder="Title"
        onChange={(e) =>
          setForm({
            ...form,
            title: e.target.value
          })
        }
      />

      <input
        value={form.description}
        placeholder="Description"
        onChange={(e) =>
          setForm({
            ...form,
            description:
              e.target.value
          })
        }
      />

      <input
        type="date"
        value={form.date}
        onChange={(e) =>
          setForm({
            ...form,
            date: e.target.value
          })
        }
      />

      <input
        value={form.location}
        placeholder="Location"
        onChange={(e) =>
          setForm({
            ...form,
            location:
              e.target.value
          })
        }
      />

      <button>
        Update Event
      </button>

    </form>

  );
}