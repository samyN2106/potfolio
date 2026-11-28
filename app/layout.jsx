import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import GlyphMatrix from "@/components/ui/glyph-matrix"  
import {NavBar} from "@/components/ui/NavBar"  
import {ThemeContextProvider} from "@/context/theme"

const geistSans = Geist({
  subsets: ["latin"],
});

export const metadata = {
  title: "Samuel NAYO",
  description: "Je suis Samuel NAYO, développeur Web Full Stack, Je conçois et développe des applications et des sites web modernes, performants et adaptés aux besoins des entreprises.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fr"
      className={`${geistSans.className} h-full antialiased`}
    >
      <ThemeContextProvider>
        <body className="min-h-full flex flex-col">
          
            <GlyphMatrix
            />
          <div className="max-w-[700px] mx-auto max-[740px]:px-5">
            <NavBar/>
            {children}
          </div>
          </body>
        </ThemeContextProvider>
    </html>
  );
}
