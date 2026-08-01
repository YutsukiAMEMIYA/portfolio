import Link from "next/link";
import Image from "next/image";


export default function Navbar() {

  return (

    <nav
      className="
      fixed
      top-0
      left-0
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
        max-w-7xl
        mx-auto
        h-16
        px-6
        md:px-12
        flex
        items-center
        justify-between
        "
      >


        {/* Logo */}

        <Link
          href="/"
          className="
          flex
          items-center
          gap-3
          "
        >

          <Image
            src="/logo2.png"
            alt="RE:TOSiA"
            width={72}
            height={18}
            className="
            w-[72px]
            h-auto
            object-contain
            "
          />


         


        </Link>



        {/* Navigation */}

        <div
          className="
          hidden
          lg:flex
          items-center
          gap-8
          text-sm
          text-gray-400
          "
        >


          <Link
            href="/"
            className="hover:text-white transition"
          >
            Dashboard
          </Link>


          <Link
            href="/matches"
            className="hover:text-white transition"
          >
            Matches
          </Link>


          <Link
            href="/teams"
            className="hover:text-white transition"
          >
            Teams
          </Link>


          <Link
            href="/rankings"
            className="hover:text-white transition"
          >
            Rankings
          </Link>


          <Link
            href="/members"
            className="hover:text-white transition"
          >
            Members
          </Link>


          <Link
            href="/news"
            className="hover:text-white transition"
          >
            News
          </Link>


        </div>




        {/* Right */}

        <div
          className="
          flex
          items-center
          gap-4
          "
        >

          <Link
            href="/login"
            className="
            text-sm
            text-gray-400
            hover:text-white
            transition
            "
          >
            Login
          </Link>



          <Link
            href="/register"
            className="
            border
            border-white
            px-4
            py-2
            text-sm
            tracking-wide
            hover:bg-white
            hover:text-black
            transition
            "
          >
            Register
          </Link>


        </div>



      </div>


    </nav>

  );
}

