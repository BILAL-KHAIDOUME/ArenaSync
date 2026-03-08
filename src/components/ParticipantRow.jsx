

function ParticipantRow({ participant }) {
  return (
    <div className="flex items-center justify-between p-3 border-b">

      <div className="flex items-center gap-3">
        <img
          src={participant.avatar}
          alt={participant.name}
          className="w-10 h-10 rounded-full object-cover"
        />

        <p className="font-medium">{participant.name}</p>
      </div>

      

    </div>
  );
}
export default ParticipantRow;