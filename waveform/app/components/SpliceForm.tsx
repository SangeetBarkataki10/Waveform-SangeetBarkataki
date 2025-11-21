function SpliceForm() {
  return (
   <div className="flex items-center justify-center mt-4 w-full">
    <div
        className="
        flex 
        w-full
        justify-center 
        bg-[#99C8D5]
        shadow
        py-2 
        px-4
        "
    >
    <input
      id="username"
      type="text"
      name="username"
      placeholder="Type highlight reel length"
      className="
        w-full
        text-center
        bg-transparent 
        text-black 
        text-lg
        placeholder:text-black/80
        placeholder:text-bold
        focus:outline-none
      "
    />
  </div>
</div>
  );
}

export default SpliceForm;
