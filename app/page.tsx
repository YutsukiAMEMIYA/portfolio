export default function Home() {

  return (

    <main className="bg-black text-white min-h-screen">


      {/* NAVBAR */}

      <nav
      className="
      fixed
      top-0
      w-full
      z-50
      bg-black/80
      backdrop-blur
      border-b
      border-white/10
      "
      >

        <div
        className="
        flex
        justify-between
        items-center
        px-8
        md:px-20
        h-16
        "
        >


          {/* ICON LOGO */}

          <div>

            <img
            src="/logo2.png"
            alt="RE:TOSiA"
            className="
            w-8
            md:w-10
            h-8
            md:h-10
            object-contain
            "
            />

          </div>





          {/* MENU */}

          <div
          className="
          hidden
          md:flex
          gap-12
          text-sm
          text-gray-400
          "
          >

            <a
            className="
            hover:text-white
            transition
            "
            >
              Home
            </a >


            <a
            className="
            hover:text-white
            transition
            "
            >
              About
            </a >


            <a
            className="
            hover:text-white
            transition
            "
            >
              Projects
            </a >


            <a
            className="
            hover:text-white
            transition
            "
            >
              Contact
            </a >


          </div>



        </div>


      </nav>








      {/* HERO */}



      <section
      className="
      min-h-screen
      flex
      items-center
      px-8
      md:px-20
      pt-20
      "
      >


        <div
        className="
        max-w-6xl
        "
        >



          {/* MAIN BRAND LOGO */}



          <img
          src="/retosia-logo.png"
          alt="RE:TOSiA"
          className="
          w-[260px]
          md:w-[430px]
          h-auto
          mb-20
          "
          />







          <p
          className="
          text-red-500
          tracking-[0.5em]
          text-xs
          mb-10
          "
          >

            CREATIVE TECHNOLOGY STUDIO

          </p >







          <h2
          className="
          text-4xl
          md:text-7xl
          font-light
          leading-tight
          tracking-tight
          text-gray-200
          "
          >

            Building digital
            <br/>
            experiences.

          </h2>







          <p
          className="
          mt-10
          max-w-xl
          text-gray-500
          text-lg
          "
          >

            Front-End Development,
            Artificial Intelligence,
            Interactive Design
            and Digital Creation.

          </p >







          <button
          className="
          mt-12
          px-10
          py-4
          border
          border-white
          text-sm
          tracking-widest
          hover:bg-white
          hover:text-black
          transition
          "
          >

            EXPLORE PROJECTS →

          </button>




        </div>



      </section>










      {/* ABOUT */}



      <section
      className="
      border-t
      border-white/10
      px-8
      md:px-20
      py-32
      "
      >


        <p
        className="
        text-red-500
        tracking-widest
        "
        >

          ABOUT

        </p >





        <h2
        className="
        mt-8
        text-5xl
        md:text-7xl
        font-bold
        "
        >

          Beyond Code.
          <br/>
          Creating Future.

        </h2>





        <p
        className="
        mt-10
        max-w-2xl
        text-gray-400
        text-lg
        "
        >

          RE:TOSiA explores the
          intersection of technology,
          creativity and AI.

        </p >


      </section>










      {/* PROJECTS */}



      <section
      className="
      border-t
      border-white/10
      px-8
      md:px-20
      py-32
      "
      >


        <p
        className="
        text-red-500
        tracking-widest
        "
        >

          PROJECTS

        </p >





        <div
        className="
        mt-12
        grid
        md:grid-cols-3
        gap-8
        "
        >


        {
          [
            "AI SYSTEM",
            "WEB EXPERIENCE",
            "DIGITAL WORLD"
          ]
          .map((project)=>(


            <div
            key={project}
            className="
            h-72
            border
            border-white/10
            p-8
            hover:border-white
            transition
            "
            >


              <h3
              className="
              text-3xl
              font-bold
              "
              >

                {project}

              </h3>



              <p
              className="
              mt-8
              text-gray-500
              "
              >

                Explore →

              </p >



            </div>


          ))
        }


        </div>


      </section>









      {/* CONTACT */}



      <footer
      className="
      border-t
      border-white/10
      px-8
      md:px-20
      py-24
      "
      >



        <h2
        className="
        text-5xl
        md:text-7xl
        font-bold
        "
        >

          Let's create
          <br/>
          something new.

        </h2>





        <p
        className="
        mt-10
        text-gray-500
        "
        >

          contact@retosia.com

        </p >






        <p
        className="
        mt-20
        text-gray-700
        text-sm
        "
        >

          © 2026 RE:TOSiA

        </p >




      </footer>



    </main>

  );
}