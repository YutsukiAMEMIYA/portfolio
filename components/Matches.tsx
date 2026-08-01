const matches = [
  {
    team: "RE:TOSiA Alpha",
    enemy: "Nova Squad",
    time: "2026.08.15 20:00",
    status: "Upcoming",
  },
  {
    team: "RE:TOSiA Beta",
    enemy: "Cyber Wolves",
    time: "2026.08.20 19:30",
    status: "Upcoming",
  },
  {
    team: "RE:TOSiA Alpha",
    enemy: "Dark Horizon",
    time: "2026.08.25 21:00",
    status: "Finished",
  },
];

export default function Matches() {
  return (
    <section
      className="
      bg-black
      text-white
      py-20
      px-6
      "
    >
      <div className="max-w-6xl mx-auto">

        <h2
          className="
          text-3xl
          font-bold
          mb-10
          "
        >
          Matches
        </h2>


        <div className="grid gap-6">

          {matches.map((match, index) => (

            <div
              key={index}
              className="
              border
              border-white/10
              rounded-xl
              p-6
              bg-white/5
              hover:bg-white/10
              transition
              "
            >

              <div className="
              flex
              justify-between
              items-center
              flex-wrap
              gap-4
              ">

                <div>

                  <h3 className="
                  text-xl
                  font-semibold
                  ">
                    {match.team}
                  </h3>

                  <p className="
                  text-gray-400
                  mt-1
                  ">
                    VS {match.enemy}
                  </p >

                </div>


                <div className="
                text-right
                ">

                  <p className="
                  text-gray-300
                  ">
                    {match.time}
                  </p >

                  <span
                    className="
                    text-sm
                    text-gray-400
                    "
                  >
                    {match.status}
                  </span>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}