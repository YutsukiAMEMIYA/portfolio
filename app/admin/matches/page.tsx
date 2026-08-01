import { supabase } from "@/lib/supabase"


export default async function MatchesPage() {

  const { data: matches } = await supabase
    .from("matches")
    .select("*")
    .order("match_time", {
      ascending: true
    })


  return (
    <main className="min-h-screen bg-black text-white px-8 py-20">


      <h1 className="text-4xl font-bold mb-12">
        Matches
      </h1>


      <div className="space-y-6">


        {matches?.length === 0 && (
          <p className="text-gray-500">
            No matches available.
          </p >
        )}



        {matches?.map((match) => (

          <div
            key={match.id}
            className="
            border
            border-white/20
            rounded-xl
            p-6
            bg-white/5
            hover:bg-white/10
            transition
            "
          >


            <div className="flex justify-between mb-4">

              <span className="text-sm text-gray-400">
                {match.game}
              </span>


              <span className="text-sm text-gray-400">
                {match.status}
              </span>

            </div>



            <h2 className="text-2xl font-semibold">

              {match.team_a}

              <span className="mx-4 text-gray-500">
                VS
              </span>

              {match.team_b}

            </h2>



            <div className="mt-4 text-gray-400">

              {match.event}

            </div>



            <div className="mt-2 text-sm">

              {match.bo}

              {" · "}

              {match.match_time}

            </div>



          </div>

        ))}



      </div>


    </main>
  )
}