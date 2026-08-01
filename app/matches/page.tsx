"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"


type Match = {
  id:number
  game:string
  team1:string
  team2:string
  score:string
  status:string
}


export default function MatchesPage(){

  const [matches,setMatches] = useState<Match[]>([])
  const [loading,setLoading] = useState(true)


  useEffect(()=>{

    async function getMatches(){

      const {data,error}=await supabase
        .from("matches")
        .select("*")
        .order("created_at",{ascending:false})


      if(error){
        console.log(error)
      }


      setMatches(data || [])
      setLoading(false)

    }


    getMatches()

  },[])



  if(loading){

    return(
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </main>
    )

  }



  return(

    <main className="
    min-h-screen
    bg-black
    text-white
    px-6
    py-20
    ">


      <h1 className="
      text-5xl
      font-bold
      mb-12
      ">
        Matches
      </h1>



      <div className="
      grid
      gap-6
      max-w-5xl
      ">


      {
        matches.map((match)=>(


          <div
          key={match.id}
          className="
          border
          border-white/20
          rounded-2xl
          p-8
          bg-white/5
          backdrop-blur
          hover:border-white/50
          transition
          "
          >


            <div className="
            flex
            justify-between
            mb-8
            ">


              <span className="
              text-gray-400
              uppercase
              ">
                {match.game}
              </span>


              <span className="
              text-sm
              border
              border-white/30
              px-3
              py-1
              rounded-full
              ">
                {match.status}
              </span>


            </div>





            <div className="
            flex
            items-center
            justify-center
            gap-8
            text-3xl
            font-bold
            ">


              <span>
                {match.team1}
              </span>


              <span className="
              text-5xl
              ">
                {match.score}
              </span>


              <span>
                {match.team2}
              </span>


            </div>



            <div className="
            text-center
            text-gray-500
            mt-6
            ">
              BO3 MATCH
            </div>



          </div>


        ))
      }


      </div>



    </main>

  )

}