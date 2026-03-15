function AddParticipantBtn({ onClick }) {
  return (
    <div className="flex justify-end mb-4">
      <button
        onClick={onClick}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
      >
        + Add Participant
      </button>

    </div>

  );


}


export default AddParticipantBtn;



