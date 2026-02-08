"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";

export default function Coba() {
  const contentRef = useRef(null);
  const reactToPrintFn = useReactToPrint({ contentRef });
  return (
    <div className=" p-12 m-12 border-2 font-instrument-sans">
      <Button onClick={reactToPrintFn}>Print</Button>
      <div
        ref={contentRef}
        className="flex flex-col items-center justify-center text-blue-900 font-instrument-sans p-12"
      >
        <h1 className="text-3xl">Hallowordl</h1>
        <Separator />
        <p className="text-red-800">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, iusto.
        </p>
      </div>
    </div>
  );
}
