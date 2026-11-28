"use client"
import Image from "next/image";
import imgProfil from "@/public/profil.jpg"
import logoSarci from "@/public/logo-sarci.jpg"
import logoLca from "@/public/logo-lca.jpg"
import logoEdheg from "@/public/logo-edheg.jpg"
import {competences} from "@/lib/competences"
import {projets} from "@/lib/projets"
import { useThemeContext } from "@/context/theme";

export default function Home() {


    const {theme}=useThemeContext()
  return (
    <>
  <header className="mb-[50px]">
    <div className="flex min-[800px]:items-center max-[800px]:flex-col max-[800px]:flex-col-reverse gap-5">
      <div className={`min-[800px]:w-[70%] ${theme==="claire" ? "text-[#737373]" : "text-[#9d9d9d]"}`}>
        <h1 className={`text-5xl font-bold mb-5 ${theme==="claire" ? "text-[#171717]" : "text-white"}`}>Salut, je suis Samuel NAYO</h1>
        <p className="text-[19px]">Développeur Web Full Stack, Je conçois et développe des applications et des sites web modernes, performants et adaptés aux besoins des entreprises.</p>
      </div>
      <div className="min-[800px]:w-[30%]   relative shrink-0 ">
        <Image className="rounded-[50%] shrink-0  border border-4 border-white shadow-[0px_0px_5px_0px_gray] w-[180px] h-[190px]" src={imgProfil}    alt="image-profil"/>
      </div>
    </div>
  </header>

  <main>
    <div className={`flex flex-col gap-[50px] ${theme==="claire" ? "text-[#737373]" : "text-[#9d9d9d]"}`}>

      <section >
        <h2 className={`text-2xl font-semibold ${theme==="claire" ? "text-[#171717]" : "text-white"}   mb-5`}>À propos de moi</h2>
        <p className="text-[15px]">
            Passionné par l'informatique et les nouvelles technologies, je suis un développeur web animé par la curiosité, le goût du challenge et l'envie constante d'apprendre.
            J'aime relever des défis, explorer de nouvelles idées et trouver des solutions aux problèmes. Doté d'une bonne capacité d'adaptation et d'un esprit analytique, j'apprécie particulièrement tout ce qui stimule la réflexion et met ma logique à l'épreuve. La programmation algorithmique représente pour moi bien plus qu'une compétence : c'est un véritable terrain d'expression de ma capacité à analyser, raisonner et résoudre des problèmes.
            Je suis convaincu que l'apprentissage est un processus continu. C'est pourquoi je cherche constamment à développer mes compétences, à repousser mes limites et à m'améliorer aussi bien sur le plan personnel que professionnel.
            En dehors du développement, je suis passionné de football, amateur de séries et parfois lecteur. J'apprécie également les jeux de réflexion, notamment le Sudoku, qui nourrissent mon goût pour la logique et les défis intellectuels.
        </p>
      </section>


      <section>
        <h2 className={`text-2xl font-semibold ${theme==="claire" ? "text-[#171717]" : "text-white"}   mb-5`}>Experience</h2>

        <div className="flex items-center justify-between text-[14px] cursor-pointer">
          <div className=" flex items-center gap-4">
              <div className=" border border-4 border-white shadow-[0px_0px_5px_0px_gray]">
                <Image className=" border border-4 border-white" src={logoSarci} width={90}  alt="image-profil"/>
              </div>

                <div>
                  <h5 className={`${theme==="claire" ? "text-[#171717]" : "text-white"}`}>Société Africaine de Raffinage en Côte d'Ivoire (S.A.R.C.I)</h5>
                  <span>Gestionnaire de stocks</span>
                </div>
            </div>

            <div>
              <span>19 Novembre - Actuellement</span>
            </div>
        </div>

      </section>



      <section>
        <h2 className={`text-2xl font-semibold  ${theme==="claire" ? "text-[#171717]" : "text-white"}  mb-5`}>Education</h2>

        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between text-[14px]">
              <div className=" flex items-center gap-4">
                  <div className="shrink-0 border border-4 rounded-[50%] border-white shadow-[0px_0px_5px_0px_gray]">
                    <Image className="border border-4 rounded-[50%] border-white" src={logoEdheg} width={40}  alt="image-profil"/>
                  </div>
                    <div>
                      <h5 className={`${theme==="claire" ? "text-[#171717]" : "text-white"}`}>Brevet de Technicien Superieur (BTS) Informatique Developpeur d'Applications</h5>
                      <span>Groupe Ecole des Hautes Etudes de Gestion (EDHEG) Abidjan - Côte d'ivoire</span>
                    </div>
                </div>
                <div>
                  <span>2024 - 2026</span>
                </div>
            </div>


            <div className="flex items-center justify-between text-[14px]">
              <div className=" flex items-center gap-4">
                  <div className="shrink-0 border border-4 rounded-[50%] border-white shadow-[0px_0px_5px_0px_gray]">
                    <Image className="border border-4 rounded-[50%] border-white" src={logoLca} width={40}  alt="image-profil"/>
                  </div>
                    <div>
                      <h5 className={`${theme==="claire" ? "text-[#171717]" : "text-white"}`}>Baccalauréat serie D</h5>
                      <span>Lycée Classique Abidjan - Côte d'ivoire</span>
                    </div>
                </div>
                <div>
                  <span>2023 - 2024</span>
                </div>
            </div>

        </div>

      </section>


      <section>
        <h2 className={`text-2xl font-semibold ${theme==="claire" ? "text-[#171717]" : "text-white"}  mb-5`}>Competences</h2>

        <div className="flex flex-wrap gap-5">

          {
            competences.map((cmp,index)=>{
              const Svg=cmp.svg
              return(
                      <div key={index} className={`flex items-center text-[20px] gap-2   rounded-[30px] px-4 py-2 ${theme==="claire" ? "shadow-[0px_0px_5px_0px_#80808040]" : "shadow-[0px_0px_5px_0px_#4f4f4f]"}`}>
                        <Svg/>
                        <h5 className="text-[12px] font-semibold">{cmp.titre}</h5>
                      </div>
              )
            })
          }
          
        </div>

      </section>


      <section className="mb-40">
        <div className={`text-center ${theme==="claire" ? "text-[#737373]" : "text-[#9d9d9d]"}`}>
          <div className="flex items-center mb-5">
            <span className={`block border border-1 h-[1px] w-full  ${theme==="claire" ? "border-[#ebebeb]" : "border-[#121212]"}`}></span>
            <h2 className={`text-2xl font-semibold  p-0 ${theme==="claire" ? "bg-[#171717] text-white" : "bg-white text-black"} px-[20px] py-[3px] rounded-[10px]`}>Projets</h2>
            <span className={`block border border-1 h-[1px] w-full  ${theme==="claire" ? "border-[#ebebeb]" : "border-[#121212]"}`}></span>
          </div>

          <h3 className={`text-2xl font-semibold ${theme==="claire" ? "text-[#171717]" : "text-white"}  mb-3`}>Découvrez mon travail</h3>

          <span className=" mb-5 block">J'ai travaillé sur divers projets, allant de sites web simples à des applications web complexes.</span>

          <div className="grid grid-cols-2 max-[620px]:grid-cols-1 gap-5">

                  { projets.map((projet,index)=>{

                 return (
                    <div key={index} className={`text-[13px] h-[470px] font-medium border border-1 ${theme==="claire" ? "border-gray-300" : "border-gray-700"} border-gray-300 pb-5 rounded-[15px] hover:shadow-[0px_0px_5px_0px_#80808099] flex flex-col justify-between relative`}>
                      <a target="bank" href={`${projet.lien}`} className="absolute w-full h-full "></a>

                          <video
                          className="mb-2"
                          style={{pointerEvents: "none"}}
                          fill
                          autoPlay
                          loop
                          preload="auto"
                          playsInline
                          muted
                          disablepictureinpicture
                          >
                            <source src={projet.video} type="video/mp4" />
                          </video>

                      {/* <div className="px-5 mt-5 text-left text-gray-800"> */}

                          <div className={`flex justify-between items-top px-5 text-left ${theme==="claire" ? "text-gray-800" : "text-[#9d9d9d]"} `}>
                            <div >
                              <h6 className={`text-xl font-semibold ${theme==="claire" ? "text-[#171717]" : "text-white"}  mb-2`}>{projet.titre}</h6>
                              <span>{projet.date}</span>
                            </div>
                            <svg className="transform rotate-45 text-2xl" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>arrow-up-light</title><path fill="currentColor" d="m12.354 5.646l5 5a.5.5 0 0 1-.708.708L12.5 7.207V18a.5.5 0 0 1-1 0V7.207l-4.146 4.147a.5.5 0 0 1-.708-.708l5-5a.5.5 0 0 1 .708 0"/></svg>
                          </div>

                          <p className=" px-5 text-left">
                           {projet.description}
                          </p>

                        <div className="flex flex-wrap gap-2 px-5">
                          {
                            projet.technologies.map((tech,index)=>{
                              return(
                                   <div key={index} className={`flex items-center text-[25px] gap-2 ${theme==="claire" ? " border border-1 border-gray-300 text-black" : "shadow-[0px_0px_5px_0px_#4f4f4f] text-white"}  rounded-[30px] px-5 py-1 `}>
                                    <h5 className="text-[11px] font-medium">{tech}</h5>
                                  </div>
                              )
                            })
                          }
                        {/* </div> */}
                      </div>
                    </div>
                 )
                     })
                  }

                 

          </div>
        </div>
      </section>




    </div>

  </main>



    </>
  )
}

