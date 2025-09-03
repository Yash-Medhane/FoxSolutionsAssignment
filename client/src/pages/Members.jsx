import React, { useEffect, useState } from "react";
import axios from "axios";

const Members = ({ libraryId = 5121 }) => {
  const [members, setMembers] = useState([]);
  const [formData, setFormData] = useState({
    memberId: "",
    memberName: "",
    address: "",
    phone: "",
    email: "",
    membershipFee: "",
    feesPaid: false,
  });
  const [editingId, setEditingId] = useState(null);

  const fetchMembers = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/members/${libraryId}/getMembers`
      );
      setMembers(res.data);
    } catch (err) {
      console.error(err);
      const errorMessage = err.response?.data || "Failed to fetch members.";
      window.alert(errorMessage);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, [libraryId]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(
          `http://localhost:5000/members/${libraryId}/updateMember/${editingId}`,
          {
            ...formData,
          }
        );
      } else {
        await axios.post(
          `http://localhost:5000/members/${libraryId}/addMember`,
          {
            ...formData,
          }
        );
      }
      setFormData({
        memberId: "",
        memberName: "",
        address: "",
        phone: "",
        email: "",
        membershipFee: "",
        feesPaid: false,
      });
      setEditingId(null);
      fetchMembers();
    } catch (err) {
      console.error(err);
      const errorMessage = err.response?.data || "Failed to save member.";
      window.alert(errorMessage);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this member?")) return;
    try {
      await axios.delete(
        `http://localhost:5000/members/${libraryId}/deleteMember/${id}`
      );
      fetchMembers();
    } catch (err) {
      console.error(err);
      const errorMessage = err.response?.data || "Failed to delete member.";
      window.alert(errorMessage);
    }
  };

  const handleEdit = (member) => {
    setFormData({
      memberId: member.memberId,
      memberName: member.memberName,
      address: member.address,
      phone: member.phone,
      email: member.email,
      membershipFee: member.membershipFee,
      feesPaid: member.feesPaid,
    });
    setEditingId(member._id);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Members</h2>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">ID</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Fee</th>
            <th className="border p-2">Paid</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(members) && members.length > 0 ? (
            members.map((m) => (
              <tr key={m._id}>
                <td className="border p-2">{m.memberId}</td>
                <td className="border p-2">{m.memberName}</td>
                <td className="border p-2">{m.phone}</td>
                <td className="border p-2">{m.email}</td>
                <td className="border p-2">{m.membershipFee}</td>
                <td className="border p-2">{m.feesPaid ? "Yes" : "No"}</td>
                <td className="border p-2 space-x-2">
                  <button
                    onClick={() => handleEdit(m)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(m._id)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center p-4">
                No members found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <form onSubmit={handleSubmit} className="space-y-4 my-8 max-w-lg mx-auto">
        <div className="flex flex-col">
          <label htmlFor="memberId" className="mb-1 text-sm font-medium text-gray-700">Member ID</label>
          <input
            id="memberId"
            type="text"
            name="memberId"
            placeholder="Member ID"
            value={formData.memberId}
            onChange={handleChange}
            className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            disabled={!!editingId}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="memberName" className="mb-1 text-sm font-medium text-gray-700">Name</label>
          <input
            id="memberName"
            type="text"
            name="memberName"
            placeholder="Name"
            value={formData.memberName}
            onChange={handleChange}
            className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="address" className="mb-1 text-sm font-medium text-gray-700">Address</label>
          <input
            id="address"
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="phone" className="mb-1 text-sm font-medium text-gray-700">Phone</label>
          <input
            id="phone"
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="email" className="mb-1 text-sm font-medium text-gray-700">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="membershipFee" className="mb-1 text-sm font-medium text-gray-700">Membership Fee</label>
          <input
            id="membershipFee"
            type="number"
            name="membershipFee"
            placeholder="Membership Fee"
            value={formData.membershipFee}
            onChange={handleChange}
            className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div className="flex items-center">
          <input
            id="feesPaid"
            type="checkbox"
            name="feesPaid"
            checked={formData.feesPaid}
            onChange={handleChange}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="feesPaid" className="ml-2 text-sm text-gray-900">Fees Paid</label>
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full"
        >
          {editingId ? "Update Member" : "Add Member"}
        </button>
      </form>
    </div>
  );
};

export default Members;