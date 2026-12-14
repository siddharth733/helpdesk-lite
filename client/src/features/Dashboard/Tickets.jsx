
import { useEffect, useState } from "react";
import { Link } from "react-router";
import TicketForm from "../../components/TicketForm";
import api from "../../api/api";


const columns = [
  { id: "open", title: "Open" },
  { id: "in_progress", title: "In Progress" },
  { id: "resolved", title: "Resolved" },
  { id: "closed", title: "Closed" },
];

export default function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchTickets = async () => {
    try {
      const res = await api.get('/tickets');
      const data = await res.data;
      setTickets(data.tickets || data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const deleteTicket = async (id) => {
    if (!window.confirm("Are you sure you want to delete this ticket?")) {
      return;
    }

    try {
      const res = await api.delete(`tickets/${id}`);

      if (!res.ok) throw new Error("Delete failed");

      setTickets((prev) => prev.filter((ticket) => ticket._id !== id));
    } catch (error) {
      alert(error.message);
    }
  };

  const saveTicket = async (formData) => {
    console.log(formData)
    const isEditing = Boolean(editingTicket);

    try {
      isEditing ? await api.put(`tickets/${editingTicket._id}`, formData) : await api.post('/tickets', formData)
      setShowForm(false);
      setEditingTicket(null);
      fetchTickets();
    } catch (error) {
      alert(error.message);
    }
  };

  const priorityColor = {
    low: "bg-green-100 text-green-700",
    medium: "bg-yellow-100 text-yellow-700",
    high: "bg-red-100 text-red-700",
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Tickets
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage and track your team's work.
            </p>
          </div>

          <button
            onClick={() => {
              setEditingTicket(null);
              setShowForm(true);
            }}
            className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            + Create Ticket
          </button>
        </div>

        {/* Summary */}
        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {columns.map((col) => (
            <div key={col.id} className="rounded-xl border bg-white p-4">
              <p className="text-sm text-gray-500">{col.title}</p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900">
                {tickets.filter((t) => t.status === col.id).length}
              </h2>
            </div>
          ))}
        </div>

        {/* Board */}
        {loading ? (
          <p className="text-gray-500">Loading tickets...</p>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {columns.map((column) => {
              const columnTickets = tickets.filter(
                (ticket) => ticket.status === column.id
              );

              return (
                <div key={column.id} className="min-w-0">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-semibold text-gray-800">
                      {column.title}
                    </h2>
                    <span className="rounded-full bg-gray-200 px-2.5 py-1 text-xs text-gray-600">
                      {columnTickets.length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {columnTickets.map((ticket) => (
                      <div
                        key={ticket._id}
                        className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:border-blue-300"
                      >
                        <Link to={`/tickets/${ticket._id}`}>
                          <h3 className="font-semibold text-gray-900 hover:text-blue-600">
                            {ticket.title}
                          </h3>
                        </Link>

                        <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                          {ticket.description}
                        </p>

                        <div className="mt-4 flex items-center justify-between">
                          <span
                            className={`rounded-md px-2 py-1 text-xs font-medium ${
                              priorityColor[ticket.priority]
                            }`}
                          >
                            {ticket.priority}
                          </span>

                          <span className="text-xs text-gray-400">
                            {new Date(ticket.createdAt).toLocaleDateString()}
                          </span>
                        </div>

                        <div className="mt-4 flex justify-between border-t pt-3">
                          <button
                            onClick={() => {
                              setEditingTicket(ticket);
                              setShowForm(true);
                            }}
                            className="text-sm font-medium text-blue-600 hover:underline"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => deleteTicket(ticket._id)}
                            className="text-sm font-medium text-red-600 hover:underline"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}

                    {columnTickets.length === 0 && (
                      <div className="rounded-xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-400">
                        No tickets
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {showForm && (
        <TicketForm
          ticket={editingTicket}
          onClose={() => {
            setShowForm(false);
            setEditingTicket(null);
          }}
          onSave={saveTicket}
        />
      )}
    </div>
  );
}
