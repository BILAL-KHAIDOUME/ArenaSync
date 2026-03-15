import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { tournamentData } from "../data/tournamentDB";
import ParticipantRow from "./ParticipantRow";
import AddParticipantBtn from "./AddParticipantBtn";
import AddParticipantForm from "./AddParticipantForm";

function CardsDetails() {

  // Get the id from the URL (example: /tournament/t1 → id = "t1")
  const { id } = useParams();

  // Used to go back to home page
  const navigate = useNavigate();

  // Which tab is active: "info" or "participants"
  const [activeTab, setActiveTab] = useState("info");

  // Show or hide the modal
  const [showModal, setShowModal] = useState(false);

  // Find the tournament that matches the URL id
  const tournament = tournamentData.find((t) => t.id === id);

  // List of participants (starts with existing ones from data)
  const [participants, setParticipants] = useState(tournament?.participants || []);

  // Form values for the new participant
  const [form, setForm] = useState({ name: "", avatar: "", status: "Pending" });

  // If no tournament found, show error
  if (!tournament) {
    return <h1 className="p-6">Tournament not found</h1>;
  }

  // Update form when user types
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Add new participant to the list
  function handleAdd() {
    if (!form.name.trim()) return; // do nothing if name is empty

    const newParticipant = {
      id: `u${Date.now()}`,
      name: form.name,
      avatar: form.avatar || `https://i.pravatar.cc/150?u=${Date.now()}`,
      status: form.status,
    };

    setParticipants([...participants, newParticipant]);
    setForm({ name: "", avatar: "", status: "Pending" }); // reset form
    setShowModal(false); // close modal
  }

  // Close modal and reset form
  function handleCancel() {
    setShowModal(false);
    setForm({ name: "", avatar: "", status: "Pending" });
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">

      {/* Back button */}
      <button onClick={() => navigate("/")} className="mb-4 text-sm text-blue-600 hover:underline">
        ← Back to Tournaments
      </button>

      {/* Tournament title and sport */}
      <div className="flex items-center gap-4 mb-6">
        <img src={tournament.sportimage} alt={tournament.sport} className="w-16 h-16 object-contain" />
        <div>
          <h1 className="text-3xl font-bold">{tournament.title}</h1>
          <span className="text-sm text-gray-500">{tournament.sport} · {tournament.status}</span>
        </div>
      </div>

      {/* Tab buttons */}
      <div className="flex gap-4 border-b mb-6">
        <button
          onClick={() => setActiveTab("info")}
          className={`pb-2 font-semibold ${activeTab === "info" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500"}`}
        >
          Info
        </button>
        <button
          onClick={() => setActiveTab("participants")}
          className={`pb-2 font-semibold ${activeTab === "participants" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500"}`}
        >
          Participants ({participants.length})
        </button>
      </div>

      {/* Info tab content */}
      {activeTab === "info" && (
        <div className="space-y-3 text-gray-700">
          <p><span className="font-semibold">📍 Location:</span> {tournament.location}</p>
          <p><span className="font-semibold">📅 Date:</span> {tournament.date}</p>
          <p><span className="font-semibold">👥 Participants:</span> {tournament.participantsCount}</p>
          <p><span className="font-semibold">🏆 Format:</span> {tournament.format}</p>
          <p><span className="font-semibold">🔒 Type:</span> {tournament.type}</p>
          <p className="mt-4">{tournament.description}</p>
        </div>
      )}

      {/* Participants tab content */}
      {activeTab === "participants" && (
        <div>

          {/* Button to open the modal */}
          <AddParticipantBtn onClick={() => setShowModal(true)} />

          {/* Show list or empty message */}
          {participants.length > 0 ? (
            <ul className="space-y-3">
              {participants.map((p) => (
                <ParticipantRow key={p.id} participant={p} />
              ))}
            </ul>
          ) : (
            <p className="text-gray-400 text-center mt-8">No participants yet. Add the first one!</p>
          )}

        </div>
      )}

      {/* Modal — only shows when showModal is true */}
      {showModal && (
        <AddParticipantForm
          form={form}
          onChange={handleChange}
          onAdd={handleAdd}
          onCancel={handleCancel}
        />
      )}

    </div>
  );
}

export default CardsDetails;