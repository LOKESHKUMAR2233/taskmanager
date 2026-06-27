import { useEffect, useState } from "react";
import API from "../api/api";
import { User, LayoutDashboard, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await API.get("/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setName(res.data.name);
      } catch (err) {
        setName("");
      }
    };

    fetchUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="w-full bg-white border-b border-gray-200 shadow-sm">

      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* USER NAME */}
        <div className="flex items-center gap-2 text-gray-700 font-medium">
          <User size={18} className="text-indigo-600" />
          <span>{`Hello, ${name}` }</span>
        </div>

        {/* TITLE */}
        <h1 className="text-xl font-bold text-gray-800">
          TaskManager
        </h1>

        {/* MENU */}
        <div className="flex items-center gap-6">

          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-1 text-gray-600 hover:text-indigo-600"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1 bg-red-500 text-white px-4 py-2 rounded-lg"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;