import React from "react";

export default function SpinStarName() {
  return (
    <div className="flex justify-center items-center w-full relative ">
      <h1 className="text-7xl lg:text-8xl font-extrabold mb-10 max-w-110 lg:max-w-130 relative text-shadow-cyan-600 text-shadow-md">
        <span>Heba Ehab</span>
        <span className="hidden md:block absolute w-full left-0 top-0 z-20 text-center md:text-left whitespace-nowrap pointer-events-none select-none">
          He
          <span className="invisible">b</span>
          a
          <span className="invisible">{"\u00A0"}</span>
          <span className="invisible">E</span>
          ha
          <span className="invisible">b</span>
        </span>
      </h1>
      <div className="absolute left-1/2 -translate-x-1/2 -z-10 md:z-0 w-150  flex justify-center items-center animate-c-rotate ">
        <div className="electron electron1 " />
        <div className="electron electron2 " />
        <div className="electron electron3 " />
      </div>
    </div>
  );
}