"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Signup() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    // Store in localStorage
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    setError("");
    alert("Signup successful!");
    router.push("/login"); // redirect to login
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSignup}
        className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md"
        autoComplete="off"
      >
        <h2 className="text-2xl font-bold text-center mb-6">Signup</h2>

        <label className="block mb-2 font-medium">Email</label>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 rounded-lg border mb-4 focus:ring focus:ring-blue-300"
        />

        <label className="block mb-2 font-medium">Password</label>
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 rounded-lg border mb-2 focus:ring focus:ring-blue-300"
        />

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 duration-200"
        >
          Signup
        </button>

        <p className="mt-4 text-center">
          Already have an account?
          <a href="/login" className="text-blue-600 hover:underline ml-1">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}
