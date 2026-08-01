import { supabase } from "@/lib/supabase";


export default async function TeamDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {


  const { id } = await params;


  console.log("ID:", id);



  const { data: team, error } = await supabase
    .from("teams")
    .select("*")
    .eq("id", id)
    .single();



  console.log("TEAM:", team);
  console.log("ERROR:", error);



  if (error || !team) {

    return (

      <main className="min-h-screen bg-black text-white p-10">

        <h1 className="text-5xl font-bold">
          Team Not Found
        </h1>


        <p className="mt-5 text-red-400">
          {error?.message}
        </p >


      </main>

    );

  }



  return (

    <main className="min-h-screen bg-black text-white p-10">


      <h1 className="text-6xl font-bold mb-10">

        {team.name}

      </h1>



      {
        team.logo_url && (

          <img

            src={team.logo_url}

            alt={team.name}

            className="
            w-48
            h-48
            object-contain
            mb-10
            "

          />

        )
      }



      <div className="
      border
      border-white/20
      rounded-xl
      p-8
      space-y-4
      ">


        <p className="text-xl">
          Game:
          <span className="ml-3 text-white/60">
            {team.game}
          </span>
        </p >


        <p className="text-xl">
          Country:
          <span className="ml-3 text-white/60">
            {team.country}
          </span>
        </p >


      </div>


    </main>

  );

}