import axios from "axios";
import React, { useState } from "react";
import { API_URL } from "../utils/env";

const UserProfile = ({ user }) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [fullName, setFullName] = useState(user.data.fullName);
  const [email, setEmail] = useState(user.data.email);

  // For modals
  const [editFullName, setEditFullName] = useState(user.data.fullName);
  const [editEmail, setEditEmail] = useState(user.data.email);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  // Edit Info Save
  const handleEditSave = async () => {
    try {
      const response = await axios.put(`${API_URL}/api/updatedetails`,
              {fullName:editFullName,email:editEmail}, {withCredentials:true}
      )

     console.log(response.data)
     setFullName(editFullName);
     setEmail(editEmail);
    setMessage("Profile updated successfully!");
    setIsEditModalOpen(false);
    } catch (error) {
      console.log(error.message)
    }
  };

  // Change Password Save
  const handlePasswordSave = async () => {
    if (!currentPassword || !newPassword) {
      setMessage("Please fill all password fields!");
      return;
    }
    const response = await axios.put(`${API_URL}/api/change-password`,
      {
        currentPassword:currentPassword,
        newPassword:newPassword
      },
      {withCredentials:true}
    )

    console.log(response.data)
    setMessage("Password changed successfully!");
    setCurrentPassword("");
    setNewPassword("");
    setIsPasswordModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-12">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md space-y-4">
        <h2 className="text-2xl font-bold mb-4">User Profile</h2>

        <div className="space-y-2">
          <div>
            <span className="font-semibold">Name: </span> {fullName}
          </div>
          <div>
            <span className="font-semibold">Role: </span> {user.data.role}
          </div>
          <div>
            <span className="font-semibold">Email: </span> {email}
          </div>
        </div>

        <div className="flex space-x-4 mt-4">
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-500"
          >
            Edit Info
          </button>
          <button
            onClick={() => setIsPasswordModalOpen(true)}
            className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-500"
          >
            Change Password
          </button>
        </div>

        {message && (
          <div className="mt-4 text-green-600 font-medium">{message}</div>
        )}
      </div>

      {/* Edit Info Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-600 bg-opacity-40">
          <div className="bg-white p-6 rounded-lg w-full max-w-sm shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Edit Info</h3>
            <input
              type="text"
              value={editFullName}
              onChange={(e) => setEditFullName(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Full Name"
            />
            <input
              type="email"
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Email"
            />
            <div className="flex justify-end space-x-3 mt-3">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleEditSave}
                className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-500"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded-lg w-full max-w-sm shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Change Password</h3>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Current Password"
            />
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="New Password"
            />
            <div className="flex justify-end space-x-3 mt-3">
              <button
                onClick={() => setIsPasswordModalOpen(false)}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handlePasswordSave}
                className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-500"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
