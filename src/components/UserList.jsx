import { useState, useEffect } from "react";
import axios from "axios";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get("https://jsonplaceholder.typicode.com/users");
      setUsers(response.data);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-purple-400 via-pink-300 to-red-300">
        <div className="loader mb-4 border-t-white"></div>
        <p className="text-white font-bold text-lg">Loading users...</p>
      </div>
    );

  if (error)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-purple-400 via-pink-300 to-red-300">
        <p className="text-white font-bold mb-4">Error: {error}</p>
        <button
          onClick={fetchUsers}
          className="px-5 py-2 bg-white text-pink-500 font-semibold rounded shadow hover:scale-105 transition"
        >
          Retry
        </button>
      </div>
    );

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-purple-200 via-pink-100 to-yellow-100">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-purple-800">
        User List
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-xl p-5 shadow-lg transform hover:scale-105 hover:shadow-2xl transition"
          >
            <div className="h-16 w-16 bg-purple-200 rounded-full flex items-center justify-center text-purple-800 font-bold text-xl mb-4">
              {user.name[0]}
            </div>
            <p className="font-semibold text-lg text-purple-700">{user.name}</p>
            <p className="text-purple-500">{user.username}</p>
            <p className="text-purple-500">{user.email}</p>
            <p className="text-gray-400 mt-2 text-sm">{user.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
