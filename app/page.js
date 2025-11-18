"use client";
import { useEffect, useState } from "react";

export default function Random(){

  const [A,setA]=useState("");
  const [res,setRes]=useState("");
  const [randFunc,setRandFunc]=useState(null);

  useEffect(()=>{
    (async()=>{
      try{

        const importMod=await import(/* webpackIgnore: true*/"/rand.js");
        const createModule= importMod.default || importMod;
        const Module= await createModule();

        setRandFunc(()=> Module.cwrap("random_under","number",["number"]));

      }catch(err){
        console.log(err);
      }
    })();
  },[]);

  const rand =()=>{
    if(!randFunc || !A) return;

    setRes(randFunc(A));
  };


  return(
    <div>
      <div>
        <input value={A} onChange={(e)=>setA(e.target.value)} placeholder="Enter max value"/>
      </div>
      <div>
        <button onClick={rand} disabled={!randFunc} >Enter</button>
      </div>
      <div>
        <output>{res}</output>
      </div>
    </div>
  );
}