export default function Footer() {

  return (

    <footer
      className="
      bg-black
      text-white
      border-t
      border-white/10
      py-10
      px-6
      "
    >

      <div
        className="
        max-w-6xl
        mx-auto
        flex
        flex-col
        md:flex-row
        justify-between
        items-center
        gap-6
        "
      >

        <div>

          <h2
            className="
            text-xl
            font-bold
            "
          >
            RE:TOSiA
          </h2>

          <p
            className="
            text-gray-500
            text-sm
            mt-2
            "
          >
            Internal Esports Platform
          </p >

        </div>


        <div
          className="
          text-gray-500
          text-sm
          "
        >

          © {new Date().getFullYear()} RE:TOSiA.
          All rights reserved.

        </div>


      </div>

    </footer>

  );

}