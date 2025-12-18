import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router";

function RegisterPage() {
  const { signup, isAuthenticated, errors: registerErrors } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (isAuthenticated) navigate("/");
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await signup({ name, surname, email, password });
  };

  return (
    <div className="flex h-[calc(100vh-100px)] items-center justify-center">
      <div className="bg-(--card-bg-color) max-w-md w-full p-10 rounded-md shadow-lg">
        {registerErrors.map((error, i) => (
          <div
            className="bg-red-500 p-2 text-white text-center my-2 rounded-md"
            key={i}
          >
            {error}
          </div>
        ))}
        <h1 className="text-3xl font-bold my-2 text-(--text-color) text-center">
          Register
        </h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-(--input-bg-color) text-(--text-color) px-4 py-2 rounded-md my-2 border border-(--input-border-color)"
            required
            autoFocus
          />
          <input
            type="text"
            placeholder="Surname"
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
            className="w-full bg-(--input-bg-color) text-(--text-color) px-4 py-2 rounded-md my-2 border border-(--input-border-color)"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-(--input-bg-color) text-(--text-color) px-4 py-2 rounded-md my-2 border border-(--input-border-color)"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-(--input-bg-color) text-(--text-color) px-4 py-2 rounded-md my-2 border border-(--input-border-color)"
            required
          />
          <button
            type="submit"
            className="bg-(--primary-color) text-white px-4 py-2 rounded-md my-2 w-full hover:opacity-90 transition-opacity"
          >
            Register
          </button>
        </form>
        <p className="flex gap-x-2 justify-between mt-4 text-(--text-color)">
          Already have an account?{" "}
          <Link to="/login" className="text-sky-500 font-bold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;
