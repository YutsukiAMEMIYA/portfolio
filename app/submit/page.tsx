"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";


export default function SubmitPage() {

  const [file,setFile] = useState<File | null>(null);

  const [name,setName] = useState("");
  const [game,setGame] = useState("");
  const [country,setCountry] = useState("");

  const [message,setMessage] = useState("");


  async function submitTeam(){

    if(!file){
      setMessage("Please select a logo");
      return;
    }


    // 1. Upload logo

    const fileName = `${Date.now()}-${file.name}`;


    const {error:uploadError}=await supabase.storage
      .from("logos")
      .upload(fileName,file);


    if(uploadError){
      console.log(uploadError);
      setMessage("Logo upload failed");
      return;
    }


    // 2. Get logo URL

    const {data:urlData}=supabase.storage
      .from("logos")
      .getPublicUrl(fileName);


    const logoUrl=urlData.publicUrl;



    // 3. Insert database

    const {error:insertError}=await supabase
      .from("teams")
      .insert({

        name:name,
        game:game,
        country:country,
        logo_url:logoUrl

      });


    if(insertError){

      console.log(insertError);
      setMessage("Database error");
      return;

    }


    setMessage("Team submitted successfully!");

  }



  return (

    <main className="min-h-screen bg-black text-white p-10">


      <h1 className="text-4xl font-bold mb-10">
        Submit Team
      </h1>



      <input
        className="block mb-5 bg-white text-black p-2"
        placeholder="Team Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />



      <input
        className="block mb-5 bg-white text-black p-2"
        placeholder="Game"
        value={game}
        onChange={(e)=>setGame(e.target.value)}
      />



      <input
        className="block mb-5 bg-white text-black p-2"
        placeholder="Country"
        value={country}
        onChange={(e)=>setCountry(e.target.value)}
      />



      <input
        type="file"
        accept="image/*"
        onChange={(e)=>{

          if(e.target.files){
            setFile(e.target.files[0])
          }

        }}
      />


      <p className="mt-5">
        {file ? file.name : "No file selected"}
      </p >



      <button
        onClick={submitTeam}
        className="
        mt-5
        px-6
        py-3
        bg-white
        text-black
        rounded
        "
      >
        Submit
      </button>



      <p className="mt-5">
        {message}
      </p >


    </main>

  );
}