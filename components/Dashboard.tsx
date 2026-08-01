const stats = [
  {
    title: "Matches",
    value: "128",
  },
  {
    title: "Wins",
    value: "96",
  },
  {
    title: "Players",
    value: "24",
  },
  {
    title: "Events",
    value: "15",
  },
];


export default function Dashboard() {

  return (
    <section className="bg-black text-white py-20">

      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-3xl font-bold mb-10">
          Dashboard
        </h2>


        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {stats.map((item)=>(
            <div
              key={item.title}
              className="
              border
              border-white/10
              p-6
              bg-white/5
              "
            >

              <p className="text-gray-400 text-sm">
                {item.title}
              </p >

              <p className="text-4xl font-bold mt-3">
                {item.value}
              </p >

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}