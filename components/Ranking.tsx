const rankings = [
  {
    rank: 1,
    team: "RE:TOSiA Alpha",
    score: "2450",
  },
  {
    rank: 2,
    team: "Nova Squad",
    score: "2200",
  },
  {
    rank: 3,
    team: "Cyber Wolves",
    score: "1980",
  },
  {
    rank: 4,
    team: "Dark Horizon",
    score: "1750",
  },
];


export default function Ranking() {

  return (

    <section
      className="
      bg-black
      text-white
      py-20
      px-6
      "
    >

      <div
        className="
        max-w-6xl
        mx-auto
        "
      >

        <h2
          className="
          text-3xl
          font-bold
          mb-10
          "
        >
          Ranking
        </h2>


        <div
          className="
          space-y-4
          "
        >

          {rankings.map((team) => (

            <div
              key={team.rank}
              className="
              flex
              justify-between
              items-center
              border
              border-white/10
              bg-white/5
              rounded-xl
              p-5
              hover:bg-white/10
              transition
              "
            >

              <div
                className="
                flex
                items-center
                gap-6
                "
              >

                <span
                  className="
                  text-2xl
                  font-bold
                  "
                >
                  #{team.rank}
                </span>


                <span
                  className="
                  text-lg
                  "
                >
                  {team.team}
                </span>

              </div>


              <span
                className="
                text-gray-300
                "
              >
                {team.score} pts
              </span>


            </div>

          ))}

        </div>


      </div>

    </section>

  );
}