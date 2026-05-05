"use client"

import { useState } from "react";


export default function NewTask() {

  const [buttons , setButton] = useState("Ahmad")




  return (
    <div>
      <h1>New Task {buttons}</h1>
      <button onClick={()=>setButton("news")}>change</button>
      
    </div>
  );
}