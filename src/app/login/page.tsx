"use client";
import { SyntheticEvent, useEffect, useState } from "react";

function getCookie(key: string): string {
  const match = document.cookie.split("; ").find((row) => row.startsWith(`${key}=`))
  return match ? decodeURIComponent(match.split("=")[1] ?? "") : ""
}

export default function Login() {
  const [name, setName] = useState<string>("");
  const [role, setRole] = useState<string>("");

  useEffect(() => {
    if (getCookie("name") && getCookie("role")) {
        window.location.replace("/")
    }
  }, [])

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const expires = new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000,
    ).toUTCString();
    document.cookie = `name=${encodeURIComponent(name.trim())}; expires=${expires}; path=/`;
    document.cookie = `role=${encodeURIComponent(role.trim())}; expires=${expires}; path=/`;
    window.location.replace("/")
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <form
        className="w-64 rounded-lg bg-emerald-900 p-6"
        onSubmit={handleSubmit}
      >
        <h2 className="mb-4 text-xl font-semibold text-white">Login</h2>

        <label htmlFor="name" className="mb-1 block text-sm text-white">
          Name
        </label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mb-4 w-full bg-green-950 rounded-lg focus:outline-none py-2"
        />
        <label htmlFor="role" className="mb-1 block text-sm text-white">
          Role
        </label>
        <input
          id="role"
          type="text"
          required
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="mb-4 w-full bg-green-950 rounded-lg focus:outline-none py-2"
        />

        <button
          type="submit"
          className="w-full rounded bg-green-950 p-2.5 text-white hover:bg-green-900/60"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
