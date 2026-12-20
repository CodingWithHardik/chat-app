"use client";
import { SyntheticEvent, useEffect, useState } from "react";

function getCookie(key: string): string {
  const match = document.cookie.split("; ").find((row) => row.startsWith(`${key}=`))
  return match ? decodeURIComponent(match.split("=")[1] ?? "") : ""
}

export default function Login() {
  const [name, setName] = useState<string>("");
  const [role, setRole] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (getCookie("name") && getCookie("role")) {
        window.location.replace("/")
    }
  }, [])

  const handleSubmit = async(e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
        const res = await fetch("/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: name.trim(),
                role: role.trim(),
                password,
            })
        })
        if (!res.ok) {
            setError("Incorrect Password")
            setPassword("")
            return
        }
        window.location.replace("/")
    } catch {
        setError("Something Went Wrong")
    } finally {
        setLoading(false)
    }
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
        <label htmlFor="password" className="mb-1 block text-sm text-white">
          Password
        </label>
        <input
          id="password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-4 w-full bg-green-950 rounded-lg focus:outline-none py-2"
        />
        {error && <p className="mb-4 text-sm text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-green-950 p-2.5 text-white hover:bg-green-900/60"
        >
          {loading ? "Checking..." : "Submit"}
        </button>
      </form>
    </div>
  );
}
