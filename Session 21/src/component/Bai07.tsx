function Bai07() {
  return (
    <div className="grid grid-cols-3 gap-4 w-[500px] mx-auto">
      {Array.from({ length: 9 }, (_, i) => (
        <div
          key={i}
          className="bg-pink-500 text-white font-bold text-center py-4 rounded-lg shadow"
        >
          0{i + 1}
        </div>
      ))}
    </div>
  );
}

export default Bai07;
