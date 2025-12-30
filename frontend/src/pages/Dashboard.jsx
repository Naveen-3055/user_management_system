import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../utils/env";
import { toast } from "react-toastify";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async (pageNo = 1) => {
    try {
      setLoading(true);
      const res = await axios.get(
        `${API_URL}/api/admin/users?page=${pageNo}`,
        { withCredentials: true }
      );
      setUsers(res.data.users);
      setPage(res.data.page);
      setTotalPages(res.data.totalPages);
    } catch {
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(page);
  }, [page]);

  const activateUser = async (id) => {
    try {
      await axios.patch(
        `${API_URL}/api/admin/user/${id}/activate`,
        {},
        { withCredentials: true }
      );
      toast.success("User activated");
      fetchUsers(page);
    } catch {
      toast.error("Activation failed");
    }
  };

  const deactivateUser = async (id) => {
    try {
      toast.success("User deactivated");
      await axios.patch(
        `${API_URL}/api/admin/user/${id}/deactivate`,
        {},
        { withCredentials: true }
      );
      
      fetchUsers(page);
    } catch {
      toast.error("Deactivation failed");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>

      {/* Card */}
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-200 text-gray-700 uppercase">
            <tr>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Full Name</th>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user._id}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4">{user.email}</td>
                <td className="px-6 py-4">{user.fullName}</td>
                <td className="px-6 py-4 capitalize">{user.role}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold
                      ${
                        user.Status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                  >
                    {user.Status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  {user.Status === "active" ? (
                    <button
                      onClick={() => deactivateUser(user._id)}
                      className="px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Deactivate
                    </button>
                  ) : (
                    <button
                      onClick={() => activateUser(user._id)}
                      className="px-4 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                    >
                      Activate
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-4 mt-6">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="font-semibold">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
