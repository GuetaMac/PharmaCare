import { useState, useEffect } from "react";
import {
  Heart,
  Users,
  Settings,
  Home,
  Stethoscope,
  User,
  Package,
} from "lucide-react";

function Doctor() {
  const [activePage, setActivePage] = useState("home");

  const menuItems = [
    { id: "home", label: "Dashboard", icon: Home },
    { id: "patients", label: "Manage Accounts", icon: Users },
    { id: "Inventory", label: "Inventory", icon: User },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  // HOME PAGE
  const HomePage = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <p className="text-gray-500">Dashboard content will go here</p>
      </div>
    </div>
  );

  const ManageAccounts = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [branchId, setBranchId] = useState("");
    const [branches, setBranches] = useState([]);
    const [message, setMessage] = useState("");
    const [users, setUsers] = useState([]);

    // Fetch branches
    useEffect(() => {
      fetch("http://localhost:5000/api/branches")
        .then((res) => res.json())
        .then((data) => setBranches(data))
        .catch((err) => console.error(err));
    }, []);

    // Fetch pharmacists
    const fetchUsers = () => {
      fetch("http://localhost:5000/api/users/pharmacists")
        .then((res) => res.json())
        .then((data) => setUsers(data))
        .catch((err) => console.error(err));
    };

    useEffect(() => {
      fetchUsers();
    }, [message]);

    const handleCreate = async (e) => {
      e.preventDefault();
      setMessage("");

      const res = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          role: "pharmacist",
          branch_id: branchId,
        }),
      });

      if (res.ok) {
        setMessage("✅ Pharmacist account created!");
        setName("");
        setEmail("");
        setPassword("");
        setBranchId("");
      } else {
        setMessage("❌ Failed to create account");
      }
    };

    const handleDelete = async (id) => {
      if (!window.confirm("Are you sure you want to delete this account?"))
        return;

      const res = await fetch(`http://localhost:5000/api/users/${id}`, {
        method: "DELETE",
      });

      if (res.ok) setMessage("✅ Account deleted");
      else setMessage("❌ Failed to delete account");
    };

    const handleUpdate = async (id, newName, newPassword) => {
      const res = await fetch(`http://localhost:5000/api/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName, password: newPassword }),
      });

      if (res.ok) setMessage("✅ Account updated");
      else setMessage("❌ Failed to update account");
    };

    return (
      <div className="space-y-6 p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center">
            <span className="w-8 h-8 mr-3 text-blue-500">👤</span>
            Account Management
          </h1>
        </div>

        <div className="bg-white rounded-lg shadow p-8 max-w-md mx-auto">
          {message && <p className="text-center mb-4">{message}</p>}

          <form className="space-y-4" onSubmit={handleCreate}>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border px-3 py-2 rounded-md"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border px-3 py-2 rounded-md"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border px-3 py-2 rounded-md"
            />
            <select
              value={branchId}
              onChange={(e) => setBranchId(e.target.value)}
              required
              className="w-full border px-3 py-2 rounded-md"
            >
              <option value="">Select Branch</option>
              {branches.map((b) => (
                <option key={b.branch_id} value={b.branch_id}>
                  {b.branch_name}
                </option>
              ))}
            </select>
            <input
              type="text"
              value="pharmacist"
              disabled
              className="w-full border px-3 py-2 rounded-md bg-gray-100 cursor-not-allowed"
            />
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors"
            >
              Create Account
            </button>
          </form>
        </div>

        {/* Pharmacist list */}
        <div className="bg-white rounded-lg shadow p-6 max-w-md mx-auto">
          <h2 className="text-xl font-bold mb-4">Pharmacist Accounts</h2>
          {users.length === 0 && (
            <p className="text-gray-500">No accounts yet.</p>
          )}
          {users.map((u) => (
            <div
              key={u.user_id}
              className="flex items-center justify-between mb-2"
            >
              <span>
                {u.name} ({u.email})
              </span>
              <div className="space-x-2">
                <button
                  onClick={() => {
                    const newName = prompt("Enter new name", u.name);
                    const newPassword = prompt("Enter new password");
                    if (newName && newPassword)
                      handleUpdate(u.user_id, newName, newPassword);
                  }}
                  className="px-2 py-1 bg-yellow-400 rounded hover:bg-yellow-500"
                >
                  Update
                </button>
                <button
                  onClick={() => handleDelete(u.user_id)}
                  className="px-2 py-1 bg-red-500 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // INVENTORY PAGE
  const InventoryPage = () => (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center">
          <Package className="w-8 h-8 mr-3 text-green-500" />
          Manage Inventory
        </h1>
      </div>
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <p className="text-gray-500">
          Inventory management content will go here
        </p>
      </div>
    </div>
  );

  // SETTINGS PAGE
  const SettingsPage = () => (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800 flex items-center">
        <Settings className="w-8 h-8 mr-3 text-purple-500" />
        Clinic Settings
      </h1>
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <p className="text-gray-500">Settings content will go here</p>
      </div>
    </div>
  );

  // RENDER CURRENT PAGE
  const renderContent = () => {
    if (activePage === "home") return <HomePage />;
    if (activePage === "patients") return <ManageAccounts />;
    if (activePage === "Inventory") return <InventoryPage />;
    if (activePage === "settings") return <SettingsPage />;

    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-bold text-gray-600">
          Select a page from sidebar
        </h1>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 to-pink-50">
      {/* Sidebar */}
      <div className="w-72 bg-gradient-to-b from-blue-600 to-blue-800 text-white shadow-xl">
        <div className="p-6">
          <div className="flex items-center mb-8">
            <div className="bg-white bg-opacity-20 p-3 rounded-full mr-3">
              <Heart className="w-8 h-8 text-pink-300" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">KidsCare</h2>
              <p className="text-blue-200 text-sm">Pediatric Clinic</p>
            </div>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`w-full flex items-center p-3 rounded-xl transition-all duration-200 ${
                    activePage === item.id
                      ? "bg-white bg-opacity-20 text-white shadow-lg"
                      : "hover:bg-white hover:bg-opacity-10 text-blue-100 hover:text-white"
                  }`}
                >
                  <Icon className="w-6 h-6 mr-3" />
                  <span className="font-semibold">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom section */}
        <div className="absolute bottom-0 left-0 right-0 w-72 p-6 bg-blue-800 bg-opacity-50">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center mr-3">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-semibold">Dr. Pediatrician</p>
              <p className="text-blue-200 text-sm">Pediatric Specialist</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-8">{renderContent()}</div>
    </div>
  );
}

export default Doctor;
