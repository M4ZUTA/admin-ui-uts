import React, { useState } from "react";
import LabeledInput from "../Elements/LabeledInput";
import Button from "../Elements/Button";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

function FormSignUp() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
    };

    if (!payload.name || !payload.email || !payload.password) {
      toast.error("Semua field wajib diisi");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        "https://jwt-auth-eight-neon.vercel.app/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Register gagal");
      } else {
        toast.success("Register Berhasil");
        e.target.reset();
      }
    } catch (error) {
      toast.error("Terjadi kesalahan server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <p className="mt-3 text-xl font-semibold text-gray-800 flex justify-center">
        Create an account
      </p>

      <div className="mt-16">
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <LabeledInput
              label="Name"
              id="name"
              name="name"
              placeholder="Your Name"
            />
          </div>

          <div className="mb-6">
            <LabeledInput
              label="Email Address"
              id="email"
              name="email"
              type="email"
              placeholder="hello@example.com"
            />
          </div>

          <div className="mb-6">
            <LabeledInput
              label="Password"
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
            />
          </div>

          <Button type="submit">
            {loading ? "Loading..." : "Register"}
          </Button>
        </form>
      </div>

      <div className="flex justify-center mt-4 text-sm">
        <span className="text-gray-500">Already have an account?</span>
        <Link to="/login" className="text-primary ml-1 font-bold">
          Sign in here
        </Link>
      </div>
    </>
  );
}

export default FormSignUp;
