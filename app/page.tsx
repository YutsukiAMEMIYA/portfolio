import Navbar from "@/components/Navbar";
import Announcement from "@/components/Announcement";
import Dashboard from "@/components/Dashboard";
import Matches from "@/components/Matches";
import Ranking from "@/components/Ranking";
import Members from "@/components/Members";
import Footer from "@/components/Footer";


export default function Home() {

  return (

    <main className="
      bg-black
      text-white
      min-h-screen
      overflow-x-hidden
    ">

      <Navbar />


      {/* Hero / Logo Area */}

      <section className="
        pt-32
        pb-20
        flex
        flex-col
        items-center
      ">

        <img
          src="/retosia-logo.png"
          alt="RE:TOSiA"
          className="
          w-64
          md:w-96
          "
        />


        <p className="
          mt-6
          text-gray-400
          tracking-widest
          text-sm
        ">
          INTERNAL ESPORTS DATABASE
        </p >

      </section>



      <Announcement />


      <Dashboard />


      <Matches />


      <Ranking />


      <Members />


      <Footer />


    </main>

  );
}