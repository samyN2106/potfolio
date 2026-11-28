
"use client"
import { useThemeContext } from "@/context/theme"
import { useEffect } from "react"

export function NavBar() {

  const {theme,setTheme}=useThemeContext()

  useEffect(()=>{
    
    document.body.style.background=`${theme==="claire" ? "white" : "black"}`

  },[theme])

   
//  <body class="bg-gray-300 flex items-center justify-center min-h-screen">
  {/* <!-- Navigation --> */}
  return(


  
      <div class="fixed bottom-10 inset-x-0 flex justify-center z-20">
        <ul class="navbar flex space-x-4 max-[350px]:space-x-2 overflow-x-auto">

          {/* <!-- Slack --> */}
          <li class="group relative flex items-center justify-center max-[600px]:w-10 w-15 transition-all duration-500 hover:w-25 max-[600px]:hover:w-15 shrink-0">
            <a href="/" class="pointer-events-auto flex items-center justify-center w-full h-full">
              <img src="/home.png" alt="Slack app icon" class="w-full object-contain "/>
            </a>
            <div class="absolute top-0 transform -translate-y-full bg-gray-100 text-gray-800 text-sm rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-all duration-500">
              Principal
            </div>
          </li>

          {/* <!-- Spotify --> */}
          <li class="group relative flex items-center justify-center max-[600px]:w-10 w-15 transition-all duration-500 hover:w-25 max-[600px]:hover:w-15 shrink-0">
            <a target="blank" href="https://github.com/samyN2106" class="pointer-events-auto flex items-center justify-center w-full h-full">
              <img src="/gt.png"/>
            </a>
            <div class="absolute top-0 transform -translate-y-full bg-gray-100 text-gray-800 text-sm rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-all duration-500">
              Github
            </div>
          </li>
          {/* <!-- Webflow --> */}
          <li class="group relative flex items-center justify-center max-[600px]:w-10 w-15 transition-all duration-500 hover:w-25 max-[600px]:hover:w-15 shrink-0">
            <a href="https://www.linkedin.com/in/samuel-nayo-5455653a4/" target="blank"  class="pointer-events-auto flex items-center justify-center w-full h-full">
              <img src="linkedin.png" alt="Webflow app icon" class="w-full object-contain"/>
            </a>
            <div class="absolute top-0 transform -translate-y-full bg-gray-100 text-gray-800 text-sm rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-all duration-500">
              Linkedin
            </div>
          </li>
          {/* <!-- Adobe Illustrator --> */}
          <li class="group relative flex items-center justify-center max-[600px]:w-10 w-15 transition-all duration-500 hover:w-25 max-[600px]:hover:w-15 shrink-0">
            <a target="blank" href="https://wa.me/2250100660216" class="pointer-events-auto flex items-center justify-center w-full h-full">
              <img src="whatsapp.png" alt="Adobe Illustrator app icon" class="w-full object-contain"/>
            </a>
            <div class="absolute top-0 transform -translate-y-full bg-gray-100 text-gray-800 text-sm rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-all duration-500">
              Whatsapp
            </div>
          </li>

          {/* <!-- Photoshop --> */}
          <li class="group relative flex items-center justify-center max-[600px]:w-10 w-15 transition-all duration-500 hover:w-25 max-[600px]:hover:w-15 shrink-0">
            <a target="blank" href="https://www.facebook.com/share/1Q5pLtUudj/" class="pointer-events-auto flex items-center justify-center w-full h-full">
              <img src="/facebook.png" alt="Photoshop app icon" class="w-full object-contain"/>
            </a>
            <div class="absolute top-0 transform -translate-y-full bg-gray-100 text-gray-800 text-sm rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-all duration-500">
              Facebook
            </div>
          </li>

          {/* <!-- Photoshop --> */}
          {/* <li class="group relative flex items-center justify-center max-[600px]:w-10 w-15 transition-all duration-500 hover:w-25 max-[600px]:hover:w-15 shrink-0">
            <a href="#" class="pointer-events-auto flex items-center justify-center w-full h-full">
              <img src="/discord.png" alt="Photoshop app icon" class="w-full object-contain"/>
            </a>
            <div class="absolute top-0 transform -translate-y-full bg-gray-100 text-gray-800 text-sm rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-all duration-500">
              Discord
            </div>
          </li> */}


          {/* <!-- Photoshop --> */}
          <li onClick={()=>setTheme(theme==="claire" ? "noir" : "claire")} class="group cursor-pointer relative flex items-center justify-center max-[600px]:w-10 w-15 transition-all duration-500 hover:w-25 max-[600px]:hover:w-15 shrink-0">
            {
              theme==="claire" ? <img src="/soleil-black.png" alt="Photoshop app icon" class="w-full object-contain"/> : <img src="/soleil-white.png" alt="Photoshop app icon" class="w-full object-contain"/> 
            }
            <div class="absolute top-0 transform -translate-y-full bg-gray-100 text-gray-800 text-sm rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-all duration-500">
              {theme}
            </div>
          </li>
          
        </ul>
      </div>

  
  )

  
}
