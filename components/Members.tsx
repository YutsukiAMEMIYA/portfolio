const members = [
  {
    name: "Slyvian",
    role: "Founder / CEO",
  },
  {
    name: "Aether",
    role: "Team Manager",
  },
  {
    name: "Nova",
    role: "Player",
  },
  {
    name: "Zero",
    role: "Player",
  },
];


export default function Members() {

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
          Members
        </h2>


        <div
          className="
          grid
          md:grid-cols-2
          gap-6
          "
        >

          {members.map((member, index) => (

            <div
              key={index}
              className="
              border
              border-white/10
              bg-white/5
              rounded-xl
              p-6
              hover:bg-white/10
              transition
              "
            >

              <h3
                className="
                text-xl
                font-semibold
                "
              >
                {member.name}
              </h3>


              <p
                className="
                text-gray-400
                mt-2
                "
              >
                {member.role}
              </p >


            </div>

          ))}

        </div>


      </div>

    </section>

  );

}