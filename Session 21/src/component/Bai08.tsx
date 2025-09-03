import React from 'react';

const Bai08 = () => {
  return (
    <div className="space-y-8 p-4">
      {/* Hình 1.1: Các phần tử nằm bên trái */}
      <div>
        <h2 className="font-bold mb-2">Hình 1.1: Các phần tử nằm bên trái</h2>
        <div className="flex justify-start space-x-2">
          <div className="w-10 h-10 bg-blue-300"></div>
          <div className="w-10 h-10 bg-blue-300"></div>
          <div className="w-10 h-10 bg-blue-300"></div>
        </div>
      </div>

      {/* Hình 1.2: Các phần tử nằm bên phải */}
      <div>
        <h2 className="font-bold mb-2">Hình 1.2: Các phần tử nằm bên phải</h2>
        <div className="flex justify-end space-x-2">
          <div className="w-10 h-10 bg-green-300"></div>
          <div className="w-10 h-10 bg-green-300"></div>
          <div className="w-10 h-10 bg-green-300"></div>
        </div>
      </div>

      {/* Hình 1.3: Các phần tử nằm ở giữa */}
      <div>
        <h2 className="font-bold mb-2">Hình 1.3: Các phần tử nằm ở giữa</h2>
        <div className="flex justify-center space-x-2">
          <div className="w-10 h-10 bg-red-300"></div>
          <div className="w-10 h-10 bg-red-300"></div>
          <div className="w-10 h-10 bg-red-300"></div>
        </div>
      </div>

      {/* Hình 1.4: Các phần tử giãn ra hai bên */}
      <div>
        <h2 className="font-bold mb-2">Hình 1.4: Các phần tử giãn ra hai bên</h2>
        <div className="flex justify-between">
          <div className="w-10 h-10 bg-yellow-300"></div>
          <div className="w-10 h-10 bg-yellow-300"></div>
        </div>
      </div>

      {/* Hình 1.5: Các phần tử giãn đều 2 bên */}
      <div>
        <h2 className="font-bold mb-2">Hình 1.5: Các phần tử giãn đều 2 bên</h2>
        <div className="flex justify-evenly">
          <div className="w-10 h-10 bg-purple-300"></div>
          <div className="w-10 h-10 bg-purple-300"></div>
          <div className="w-10 h-10 bg-purple-300"></div>
        </div>
      </div>

      {/* Hình 1.6: Các phần tử giữa đều */}
      <div>
        <h2 className="font-bold mb-2">Hình 1.6: Các phần tử giữa đều</h2>
        <div className="flex justify-center space-x-2">
          <div className="w-10 h-10 bg-pink-300"></div>
          <div className="w-10 h-10 bg-pink-300"></div>
          <div className="w-10 h-10 bg-pink-300"></div>
          <div className="w-10 h-10 bg-pink-300"></div>
        </div>
      </div>
    </div>
  );
};

export default Bai08;
