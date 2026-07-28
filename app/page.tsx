"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-900 to-black text-white">


      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/10">

        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

          <h1 className="text-2xl font-black">
            RETOSIA
          </h1>


          <div className="flex gap-6 text-gray-200">

            <a href=" " className="hover:text-cyan-400">
              Home
            </a >

            <a href="#about" className="hover:text-cyan-400">
              About
            </a >

            <a href="#projects" className="hover:text-cyan-400">
              Projects
            </a >

            <a href="#contact" className="hover:text-cyan-400">
              Contact
            </a >

          </div>

        </div>

      </nav>



      {/* Hero */}

      <section
        id="home"
        className="min-h-screen flex flex-col justify-center items-center text-center px-4 pt-20"
      >


        <motion.div
          initial={{opacity:0,y:-50}}
          animate={{opacity:1,y:0}}
          transition={{duration:1}}
        >

          <Image
            src="/avatar.jpg"
            alt="avatar"
            width={180}
            height={180}
            className="rounded-full border-4 border-white shadow-2xl mx-auto"
          />

        </motion.div>



        <p className="text-cyan-400 text-xl mt-8">
          THIS IS
        </p >



        <h1 className="text-7xl font-black mt-2 bg-gradient-to-r from-cyan-300 via-white to-blue-300 text-transparent bg-clip-text">

          RETOSIA

        </h1>



        <h2 className="text-3xl mt-4 text-gray-200">

          Front-End Developer & AI Explorer

        </h2>



        <p className="mt-5 text-gray-400">

          IT · GAMES · MUSIC

        </p >



        <div className="flex gap-5 mt-10">

          <button className="bg-cyan-400 text-black px-8 py-3 rounded-xl font-bold hover:scale-110 transition">

            作品

          </button>


          <button className="border border-white px-8 py-3 rounded-xl hover:bg-white hover:text-black transition">

            联系

          </button>


        </div>


      </section>





      {/* About */}

      <section
        id="about"
        className="py-24 max-w-5xl mx-auto px-6 text-center"
      >

        <h2 className="text-5xl font-bold mb-8">
          About Me
        </h2>


        <p className="text-gray-300 text-lg leading-relaxed">

          I am a Front-End Developer who loves creating
          beautiful interfaces, exploring AI technology,
          building interactive experiences and learning
          new things.

        </p >


      </section>





      {/* Projects */}

      <section
        id="projects"
        className="py-24 px-6 max-w-6xl mx-auto"
      >

        <h2 className="text-5xl font-bold text-center mb-12">

          Projects

        </h2>



        <div className="grid md:grid-cols-3 gap-8">


          {[
            {
              title:"AI Chat App",
              tech:"Next.js · AI · Tailwind"
            },
            {
              title:"Game Website",
              tech:"React · Animation"
            },
            {
              title:"Portfolio",
              tech:"Next.js · Framer Motion"
            }

          ].map((project)=>(
            
            <motion.div

              key={project.title}

              whileHover={{scale:1.05}}

              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8"

            >

              <h3 className="text-2xl font-bold mb-4">

                {project.title}

              </h3>


              <p className="text-gray-300">

                {project.tech}

              </p >


              <button className="mt-6 text-cyan-400">

                View Project →

              </button>


            </motion.div>

          ))}


        </div>


      </section>





      {/* Skills */}

      <section className="py-24 text-center">


        <h2 className="text-5xl font-bold mb-10">

          Skills

        </h2>



        <div className="flex flex-wrap justify-center gap-4">


          {
            [
              "HTML",
              "CSS",
              "JavaScript",
              "React",
              "Next.js",
              "Tailwind",
              "AI"
            ].map(skill=>(

              <span

              key={skill}

              className="px-6 py-3 rounded-full border border-cyan-400/50 bg-blue-900/30 hover:bg-cyan-400 hover:text-black transition"

              >

                {skill}

              </span>


            ))
          }


        </div>


      </section>





      {/* Contact */}

      <section
        id="contact"
        className="py-24 text-center"
      >

        <h2 className="text-5xl font-bold mb-8">

          Contact

        </h2>


        <p className="text-gray-300">

          Email:  YUTSUKI002@gmail.com

        </p >


      </section>





      <footer className="py-8 text-center border-t border-white/10 text-gray-400">

        © 2026 RETOSIA. All Rights Reserved.

      </footer>



    </main>
  );
}