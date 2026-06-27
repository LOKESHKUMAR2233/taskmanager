import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { UserPlus } from "lucide-react";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!name || !email || !password) {
      toast.error("Please fill all fields ⚠️");
      return;
    }

    try {
      setLoading(true);

      await API.post("/auth/register", { name, email, password });

      toast.success("Account Created Successfully 🚀");

      navigate("/");
    } catch (err) {
      toast.error("Registration Failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">

      <div className="bg-white border border-gray-200 shadow-xl rounded-2xl p-8 w-full max-w-md">

        {/* TITLE */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2 flex items-center justify-center gap-2">
          <UserPlus className="text-indigo-600" />
          Create Account
        </h2>

        <p className="text-center text-gray-500 mb-6">
          Register to start managing tasks
        </p>

        {/* NAME */}
        <input
          type="text"
          placeholder="Full Name"
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
        />

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-6 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
        />

        {/* BUTTON */}
        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
        >
          {loading ? "Creating..." : "Register"}
          <UserPlus size={18} />
        </button>

        {/* FOOTER */}
        <p className="text-center text-gray-500 mt-4 text-sm">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/")}
            className="text-indigo-600 font-semibold cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}

export default Register;