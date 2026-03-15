function AddParticipantForm({ form, onChange, onAdd, onCancel }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md mx-4">

        <h2 className="text-xl font-bold mb-4">Add Participant</h2>

        <div className="space-y-3">


          <div>
            <label className="block text-sm font-medium mb-1">Name *</label>
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              placeholder="e.g. John Doe"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Avatar URL{" "}
              <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <input
              name="avatar"
              value={form.avatar}
              onChange={onChange}
              placeholder="https://..."
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

          </div>

          <div>
            
            <label className="block text-sm font-medium mb-1">Status</label>
            
            <select
              name="status"
              value={form.status}
              onChange={onChange}
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option>Pending</option>
              <option>Confirmed</option>
            </select>
          </div>

        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onAdd}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Add
          </button>
          <button
            onClick={onCancel}
            className="flex-1 border py-2 rounded-lg font-semibold text-gray-600 hover:bg-gray-100 transition"
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}

export default AddParticipantForm;