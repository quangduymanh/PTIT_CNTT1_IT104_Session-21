function Bai05() {
  return (
    <div className="relative w-80 h-40 bg-sky-200 p-4 rounded-lg shadow-md">
      <p className="text-sky-900 font-medium">Relative parent</p>
      <div className="absolute bottom-2 left-2 bg-cyan-500 text-white font-semibold px-4 py-2 rounded-md shadow-lg">
        Absolute child
      </div>
    </div>
  );
}

export default Bai05;
