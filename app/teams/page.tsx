import { supabase } from "@/lib/supabase";
import Link from "next/link";


export default async function TeamsPage() {


  const { data: teams, error } = await supabase
    .from("teams")
    .select("*")
    .order("created_at", {
      ascending: false,
    });



  if (error) {

    return (

      <main className="
        min-h-screen
        bg-black
        text-white
        p-10
      ">

        <h1 className="
          text-5xl
          font-bold
          mb-6
        ">
          Error
        </h1>


        <p className="text-white/60">

          {error.message}

        </p >


      </main>

    );

  }



  return (

    <main className="
      min-h-screen
      bg-black
      text-white
      p-10
    ">


      <h1 className="
        text-5xl
        font-bold
        mb-10
      ">

        Teams

      </h1>



      <div className="
        grid
        grid-cols-1
        md:grid-cols-3
        gap-8
      ">


        {
          teams?.map((team) => (


            <Link

              key={team.id}

              href={`/teams/${team.id}`}

              className="
                block
                border
                border-white/20
                rounded-xl
                p-6
                hover:border-white
                hover:bg-white/5
                transition
              "

            >


              {
                team.logo_url && (

                  <img

                    src={team.logo_url}

                    alt={team.name}

                    className="
                      w-32
                      h-32
                      object-contain
                      mb-6
                    "

                  />

                )
              }



              <h2 className="
                text-3xl
                font-bold
              ">

                {team.name}

              </h2>



              <p className="
                mt-3
                text-white/60
              ">

                {team.game}

              </p >



              <p className="
                text-white/60
              ">

                {team.country}

              </p >



            </Link>


          ))
        }


      </div>


    </main>

  );

}