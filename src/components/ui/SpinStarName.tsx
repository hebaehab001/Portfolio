import React from "react";

export default function SpinStarName() {
  return (
    <div className="flex justify-center items-center w-full relative ">
      <h1 className="text-8xl font-extrabold mb-10 max-w-150 relative text-shadow-cyan-600 text-shadow-md">
        Heba Ehab
        <span className="absolute left-0 top-0 z-10 ">
          He<span className="invisible">b</span>a E
          <span className="invisible">h</span>a
          <span className="invisible">b</span>
        </span>
      </h1>
      <div className="absolute  left-1/2 -translate-x-1/2  w-150  flex justify-center items-center animate-c-rotate ">
        <div className="electron electron1 " />
        <div className="electron electron2 " />
        <div className="electron electron3 " />
      </div>
    </div>
  );
}