// "use client";

import { useEffect } from "react";
// import Spline from "@splinetool/react-spline";
import Spline from "@splinetool/react-spline/next";

export default function SplineViewer() {
  return (
    <div className="absolute bg-transparent -bottom-10 w-[100%] h-[100vh] object-contain z-0">
      <Spline scene="https://prod.spline.design/lwKtQlDXbi1dz06V/scene.splinecode" />
    </div>
  );
}
