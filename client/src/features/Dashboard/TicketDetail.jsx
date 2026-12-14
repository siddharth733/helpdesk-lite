
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import api from "../../api/api";

export default function TicketDetails() {
  const { id } = useParams();

  const [ticket, setTicket] = useState(null);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchTicket = async () => {
    try {
      const res = await api.get(`/tickets/${id}`, {
        credentials: "include",
      });

      if (!res.ok) throw new Error("Ticket not found");

      const data = await res.json();
      setTicket(data.ticket || data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTicket();
  }, [id]);

  const addComment = async (e) => {
    e.preventDefault();

    if (!comment.trim()) return;

    try {
      const res = await api.post(`/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          ticketId: id,
          content: comment,
        }),
      });

      if (!res.ok) throw new Error("Unable to add comment");

      setComment("");
      fetchTicket();
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;
  if (!ticket) return <div className="p-8">Ticket not found.</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="mx-auto max-w-5xl">

        <Link
          to="/tickets"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          ← Back to Tickets
        </Link>

        <div className="mt-6 rounded-xl border bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm text-gray-400">
              Ticket #{ticket._id.slice(-6)}
            </span>

            <span className="rounded-md bg-blue-100 px-3 py-1 text-sm text-blue-700">
              {ticket.status.replace("_", " ")}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-bold text-gray-900">
            {ticket.title}
          </h1>

          <p className="mt-4 whitespace-pre-wrap text-gray-600">
            {ticket.description}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4 border-t pt-5">
            <div>
              <p className="text-xs text-gray-400">Priority</p>
              <p className="mt-1 font-medium capitalize">
                {ticket.priority}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">Assigned To</p>
              <p className="mt-1 font-medium">
                {ticket.assignedTo?.name || "Unassigned"}
              </p>
            </div>
          </div>
        </div>

        {/* Comments */}
        <div className="mt-6 rounded-xl border bg-white p-6">
          <h2 className="text-lg font-bold text-gray-900">
            Activity and Comments
          </h2>

          <form onSubmit={addComment} className="mt-5">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write a comment..."
              rows={3}
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            />

            <div className="mt-3 flex justify-end">
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Add Comment
              </button>
            </div>
          </form>

          <div className="mt-6 space-y-5">
            {ticket.comments?.map((item) => (
              <div key={item._id} className="border-t pt-4">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-gray-800">
                    {item.createdBy?.name || "User"}
                  </p>

                  <span className="text-xs text-gray-400">
                    {new Date(item.createdAt).toLocaleString()}
                  </span>
                </div>

                <p className="mt-2 text-sm text-gray-600">
                  {item.content}
                </p>
              </div>
            ))}

            {!ticket.comments?.length && (
              <p className="text-sm text-gray-400">
                No comments yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
