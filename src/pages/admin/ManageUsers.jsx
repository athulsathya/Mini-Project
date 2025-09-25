import React, { useEffect, useState } from "react";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    setUsers(JSON.parse(localStorage.getItem("fo_users_v1") || "[]"));
  }, []);

  const toggleRole = (id) => {
    const updated = users.map((u) =>
      u.id === id ? { ...u, role: u.role === "user" ? "admin" : "user" } : u
    );
    setUsers(updated);
    localStorage.setItem("fo_users_v1", JSON.stringify(updated));
  };

  return (
    <div className="container mx-auto p-6">
      <h3 className="text-xl font-bold mb-4">Users</h3>
      {users.length === 0 ? (
        <p>No users registered yet.</p>
      ) : (
        <div className="space-y-3">
          {users.map((u) => (
            <div
              key={u.id}
              className="bg-white p-3 rounded shadow flex justify-between"
            >
              <div>
                <div className="font-semibold">{u.name}</div>
                <div className="text-sm text-gray-500">{u.email}</div>
              </div>
              <div>
                <div className="text-sm">Role: {u.role}</div>
                <button
                  onClick={() => toggleRole(u.id)}
                  className="mt-2 text-blue-600"
                >
                  Toggle
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
