import { useEffect, useState } from "react";
import { errorToast, successToast } from "../utils/toast";
import api from "../api/api";

export default function TicketForm({ ticket, onClose, onSave }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "medium",
    status: "open",
    assignedTo: "",
  });

  const [users, setUsers] = useState([]);

  async function getUsers() {
    try {
      const response = await api.get("/auth/getAll");
      console.log("User fetched successfully:", response.data);
      // successToast(response.data.message);
      setUsers(response.data.data);
    } catch (error) {
      console.error("Error fetching user:", error);
      errorToast("Failed to fetch user data.");
      return null;
    }
  }

  useEffect(() => {
    getUsers()
  }, [])

  useEffect(() => {
    if (ticket) {
      setForm({
        title: ticket.title || "",
        description: ticket.description || "",
        priority: ticket.priority || "medium",
        status: ticket.status || "open",
        assignedTo: ticket.assignedTo?._id || ticket.assignedTo || "",
      });
    }
  }, [ticket]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            {ticket ? "Update Ticket" : "Create Ticket"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="text-xl text-gray-400 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              minLength={5}
              maxLength={120}
              placeholder="Enter ticket title"
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              rows={4}
              placeholder="Describe the issue..."
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Priority
              </label>
              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="w-full rounded-lg border px-3 py-2"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-lg border px-3 py-2"
              >
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>

          <div>
            {/* <label className="mb-1 block text-sm font-medium text-gray-700">
              Assigned User ID
            </label>
            <input
              name="assignedTo"
              value={form.assignedTo}
              onChange={handleChange}
              required
              placeholder="Enter assigned user ID"
              className="w-full rounded-lg border px-3 py-2"
            /> */}
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Assigned User ID
              </label>
              <select
                name="assignedTo"
                value={form.assignedTo}
                onChange={handleChange}
                className="w-full rounded-lg border px-3 py-2"
              >
                {
                  users?.map((item) => 
                    <option key={item._id} value={item._id}>{item.name} - {item.email}</option>
                  )
                }
              </select>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            {ticket ? "Update Ticket" : "Create Ticket"}
          </button>
        </div>
      </form>
    </div>
  );
}
