import { useAuth } from "../context/AuthContext";

const Topbar = () => {
  const { name, logout } = useAuth();

  return (
    <header className="h-14 bg-white shadow flex items-center justify-between px-6">
      <span className="font-semibold">Welcome, {name}</span>

      <button
        onClick={logout}
        className="text-sm bg-red-500 text-white px-3 py-1 rounded"
      >
        Logout
      </button>
    </header>
  );
};

export default Topbar;
