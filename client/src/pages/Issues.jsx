import React, { useEffect, useState } from "react";
import axios from "axios";

const IssueRecords = ({ libraryId = 5121 }) => {
  const [issues, setIssues] = useState([]);
  const [form, setForm] = useState({
    bookId: "",
    memberId: "",
    returnDate: "",
  });
  const [bookName, setBookName] = useState("");
  const [memberName, setMemberName] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchIssues = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/issues/${libraryId}/getIssueBooks`
      );
      setIssues(res.data);
    } catch (error) {
      console.error(error);
      const errorMessage =
        error.response?.data || "Failed to fetch issue records.";
      window.alert(errorMessage);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, [libraryId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBookIdChange = async (e) => {
    const bookId = e.target.value;
    setForm({ ...form, bookId });
    if (bookId) {
      try {
        const res = await axios.get(
          `http://localhost:5000/books/${libraryId}/getBookName/${bookId}`
        );
        setBookName(res.data);
      } catch (error) {
        setBookName("Book not found");
        console.error("Error fetching book name:", error);
      }
    } else {
      setBookName("");
    }
  };

  const handleMemberIdChange = async (e) => {
    const memberId = e.target.value;
    setForm({ ...form, memberId });
    if (memberId) {
      try {
        const res = await axios.get(
          `http://localhost:5000/members/${libraryId}/getMemberName/${memberId}`
        );
        setMemberName(res.data);
      } catch (error) {
        setMemberName("Member not found");
        console.error("Error fetching member name:", error);
      }
    } else {
      setMemberName("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (bookName === "Book not found" || memberName === "Member not found") {
        window.alert("Please provide valid Book ID and Member ID.");
        return;
      }

      const updatedForm = { ...form, bookName, memberName, libraryId };

      if (editingId) {
        await axios.put(
          `http://localhost:5000/issues/${libraryId}/updateIssueBook/${editingId}`,
          updatedForm
        );
      } else {
        await axios.post(
          `http://localhost:5000/issues/${libraryId}/addIssueBook`,
          updatedForm
        );
      }

      setForm({
        bookId: "",
        memberId: "",
        returnDate: "",
      });
      setBookName("");
      setMemberName("");
      setEditingId(null);
      fetchIssues();
    } catch (error) {
      console.error(error);
      const errorMessage = error.response?.data || "Failed to save record.";
      window.alert(errorMessage);
    }
  };

  const handleEdit = async (issue) => {
    setForm({
      bookId: issue.bookId,
      memberId: issue.memberId,
      returnDate: issue.returnDate?.split("T")[0] || "",
    });
    setEditingId(issue._id);
    setBookName(issue.bookName);
    setMemberName(issue.memberName);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    try {
      await axios.delete(
        `http://localhost:5000/issues/${libraryId}/deleteIssueBook/${id}`
      );
      fetchIssues();
    } catch (error) {
      console.error(error);
      const errorMessage = error.response?.data || "Failed to delete record.";
      window.alert(errorMessage);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Issue Records</h2>
      <table className="table-auto border-collapse border border-gray-300 w-full">
        <thead className="bg-gray-200">
          <tr>
            <th className="border border-gray-300 px-4 py-2">Book Name</th>
            <th className="border border-gray-300 px-4 py-2">Member Name</th>
            <th className="border border-gray-300 px-4 py-2">Issue Date</th>
            <th className="border border-gray-300 px-4 py-2">Return Date</th>
            <th className="border border-gray-300 px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {issues.map((issue) => (
            <tr key={issue._id}>
              <td className="border border-gray-300 px-4 py-2">
                {issue.bookName}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {issue.memberName}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {issue.issueDate
                  ? new Date(issue.issueDate).toLocaleDateString()
                  : "-"}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {issue.returnDate
                  ? new Date(issue.returnDate).toLocaleDateString()
                  : "-"}
              </td>
              <td className="border border-gray-300 px-4 py-2 space-x-2">
                <button
                  onClick={() => handleEdit(issue)}
                  className="bg-yellow-500 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(issue._id)}
                  className="bg-red-600 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <form onSubmit={handleSubmit} className="space-y-4 my-6 max-w-lg mx-auto">
        <div className="flex flex-col">
          <label htmlFor="bookId" className="mb-1 text-sm font-medium text-gray-700">Book ID</label>
          <input
            id="bookId"
            type="text"
            name="bookId"
            value={form.bookId}
            onChange={handleBookIdChange}
            placeholder="Book ID"
            className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        {bookName && (
          <p className="text-sm text-gray-600">Book Name: {bookName}</p>
        )}
        <div className="flex flex-col">
          <label htmlFor="memberId" className="mb-1 text-sm font-medium text-gray-700">Member ID</label>
          <input
            id="memberId"
            type="text"
            name="memberId"
            value={form.memberId}
            onChange={handleMemberIdChange}
            placeholder="Member ID"
            className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        {memberName && (
          <p className="text-sm text-gray-600">Member Name: {memberName}</p>
        )}
        <div className="flex flex-col">
          <label htmlFor="returnDate" className="mb-1 text-sm font-medium text-gray-700">Return Date</label>
          <input
            id="returnDate"
            type="date"
            name="returnDate"
            value={form.returnDate}
            onChange={handleChange}
            className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
        >
          {editingId ? "Update" : "Add"} Record
        </button>
      </form>
    </div>
  );
};

export default IssueRecords;