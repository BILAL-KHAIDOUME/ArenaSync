function ParticipantRow({ participant }) {
  return (
    <li className="flex items-center gap-4 p-3 border rounded-lg">
      <img
        src={participant.avatar}
        alt={participant.name}
        className="w-10 h-10 rounded-full object-cover"
      />
      <span className="font-medium">{participant.name}</span>
      <span
        className={`ml-auto text-sm px-2 py-1 rounded-full ${
          participant.status === "Confirmed"
            ? "bg-green-100 text-green-700"
            : "bg-yellow-100 text-yellow-700"
        }`}
      >
        {participant.status}
      </span>
    </li>
  );
}

export default ParticipantRow;