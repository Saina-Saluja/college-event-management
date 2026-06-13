import { useState } from "react";
import API from "../services/api";
import { useRouter } from "next/router";

export default function Login() {

  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res =
        await API.post(
          "/auth/login",
          form
        );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "role",
        res.data.role
      );

      router.push("/");

    } catch (error) {

      alert(
        error.response?.data?.message
      );

    }

  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        placeholder="Email"
        onChange={(e) =>
          setForm({
            ...form,
            email: e.target.value
          })
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setForm({
            ...form,
            password: e.target.value
          })
        }
      />

      <button>
        Login
      </button>

    </form>
  );
}