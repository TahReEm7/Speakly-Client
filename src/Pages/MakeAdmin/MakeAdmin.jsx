import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { FaCrown, FaMedal } from "react-icons/fa";

const USERS_PER_PAGE = 10;

const ManageAdmin = () => {
  const axiosSecure = useAxiosSecure();
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axiosSecure.get("/users");
      setUsers(res.data);
    } catch (err) {
      toast.error("Failed to fetch users");
    }
  };

  const handleRoleChange = async (user) => {
    const action = user.role === "admin" ? "remove" : "make";
    const confirm = await Swal.fire({
      title: `${action === "make" ? "Make Admin" : "Remove Admin"}?`,
      text: `${user.name || user.email}`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: action === "make" ? "Yes, Promote" : "Yes, Demote",
    });

    if (!confirm.isConfirmed) return;

    try {
      const endpoint =
        action === "make" ? "/users/admin" : "/users/remove-admin";

      const res = await axiosSecure.patch(endpoint, { email: user.email });

      if (res.data.modifiedCount > 0) {
        toast.success(
          `${user.name || user.email} is now ${
            action === "make" ? "an Admin" : "a User"
          }`
        );
        fetchUsers(); // refresh the list
      } else {
        toast.error("Operation failed");
      }
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  // Filter users based on search input
  const filteredUsers = users.filter((u) =>
    (u.name || u.email).toLowerCase().includes(search.trim().toLowerCase())
  );

  // Pagination calculations
  const totalPages = Math.ceil(filteredUsers.length / USERS_PER_PAGE);
  const startIndex = (currentPage - 1) * USERS_PER_PAGE;
  const currentUsers = filteredUsers.slice(startIndex, startIndex + USERS_PER_PAGE);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-base-200 rounded shadow">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">
        Manage Admins
      </h2>

      <input
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1); // Reset to first page when search changes
        }}
        className="w-full border px-4 py-2 mb-6 rounded focus:outline-blue-500"
      />

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-blue-100 text-blue-700">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-center">Subscription</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {currentUsers.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-6 text-gray-500">
                  No users found.
                </td>
              </tr>
            ) : (
              currentUsers.map((user) => (
                <tr key={user._id} className="border-t hover:bg-base-300">
                  <td className="p-3">{user.name || "N/A"}</td>
                  <td className="p-3">{user.email}</td>
                  <td className="p-3 text-center">
                    {user.badge === "gold" ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 text-sm font-medium">
                        <FaCrown className="text-yellow-500" />
                        Gold
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 text-sm font-medium">
                        <FaMedal className="text-orange-500" />
                        Bronze
                      </span>
                    )}
                  </td>

                  <td className="p-3 text-center">
                    <button
                      onClick={() => handleRoleChange(user)}
                      className={`px-4 py-1 text-sm rounded font-medium ${
                        user.role === "admin"
                          ? "bg-red-100 text-red-600 hover:bg-red-200"
                          : "bg-blue-100 text-blue-600 hover:bg-blue-200"
                      }`}
                    >
                      {user.role === "admin" ? "Remove Admin" : "Make Admin"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-4 flex justify-center items-center gap-2">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded bg-blue-100 text-blue-600 disabled:opacity-50"
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, idx) => {
            const page = idx + 1;
            return (
              <button
                key={page}
                onClick={() => goToPage(page)}
                className={`px-3 py-1 rounded ${
                  page === currentPage
                    ? "bg-blue-600 text-white"
                    : "bg-blue-100 text-blue-600 hover:bg-blue-200"
                }`}
              >
                {page}
              </button>
            );
          })}

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 rounded bg-blue-100 text-blue-600 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ManageAdmin;
