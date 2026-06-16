import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import API from "../../services/api";

export default function EventDetails() {

  const router = useRouter();

  const { id } = router.query;

  const [event, setEvent] =
    useState(null);

  const [rating, setRating] =
    useState(5);

  const [comment, setComment] =
    useState("");

  const [feedbacks, setFeedbacks] =
    useState([]);

  const [avgRating, setAvgRating] =
    useState(0);

  useEffect(() => {

    if (!id) return;

    loadEvent();
    loadFeedback();

  }, [id]);

  const loadEvent = async () => {

    try {

      const res =
        await API.get("/events");

      const found =
        res.data.find(
          (e) => e._id === id
        );

      setEvent(found);

    } catch (err) {

      console.log(err);

    }

  };

  const loadFeedback =
  async () => {

    try {

      const res =
        await API.get(
          `/feedback/${id}`
        );

      setFeedbacks(
        res.data.feedbacks
      );

      setAvgRating(
        res.data.avgRating
      );

    } catch (err) {

      console.log(err);

    }

  };

  const submitFeedback =
  async () => {

    try {

      await API.post(
        "/feedback",
        {
          eventId: id,
          rating,
          comment,
          userName: "Student"
        }
      );

      setComment("");

      loadFeedback();

      alert(
        "Feedback Submitted"
      );

    } catch (err) {

      console.log(err);

    }

  };

  if (!event) {
    return <h2>Loading...</h2>;
  }

  return (

    <div
      style={{
        padding: "20px"
      }}
    >

      <h2>
        {event.title}
      </h2>

      <p>
        {event.description}
      </p>

      <p>
        📅 {event.date}
      </p>

      <p>
        📍 {event.location}
      </p>

      <h3>
        Average Rating:
        {" "}
        {avgRating.toFixed(1)}
        ⭐
      </h3>

      <hr />

      <h3>
        Give Feedback
      </h3>

      <select
        value={rating}
        onChange={(e) =>
          setRating(
            Number(
              e.target.value
            )
          )
        }
      >
        <option value="1">
          1 Star
        </option>

        <option value="2">
          2 Star
        </option>

        <option value="3">
          3 Star
        </option>

        <option value="4">
          4 Star
        </option>

        <option value="5">
          5 Star
        </option>

      </select>

      <br />
      <br />

      <textarea
        placeholder="Write Feedback"
        value={comment}
        onChange={(e) =>
          setComment(
            e.target.value
          )
        }
        style={{
          width: "100%",
          height: "100px"
        }}
      />

      <br />
      <br />

      <button
        onClick={
          submitFeedback
        }
      >
        Submit Feedback
      </button>

      <hr />

      <h3>
        User Reviews
      </h3>

      {feedbacks.length === 0 && (
        <p>
          No Feedback Yet
        </p>
      )}

      {feedbacks.map(
        (f, index) => (

        <div key={index}>

          <p>
            ⭐ {f.rating}
          </p>

          <p>
            {f.comment}
          </p>

          <hr />

        </div>

      ))}
    </div>

  );
}