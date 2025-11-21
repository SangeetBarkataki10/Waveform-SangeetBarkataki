function SpliceForm() {
  return (
   <div className="flex items-center gap-3 mt-5 rounded-lg bg-white p-3 shadow">
  <label 
    htmlFor="time" 
    className="text-gray-700 text-base select-none"
  >
    Slice length:
  </label>

  <input
    id="time"
    type="text"
    name="time"
    placeholder="5"
    className="w-16 bg-gray-100 border border-gray-300 rounded px-2 py-1 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
  />
</div>
  );
}

export default SpliceForm;
