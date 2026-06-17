import React from "react";

function Spinner({ height = "100vh" }: { height?: string }) {
  return (
    <div className="flex items-center justify-center" style={{ height }}>
      <div className="w-10 h-10 border-8 border-primary border-t-gray-200 rounded-full animate-spin"></div>
    </div>
  );
}

export default Spinner;
