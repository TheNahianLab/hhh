import "./globals.css"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { ThemeProvider } from "./ThemeProvider"

export const metadata = {
  title: "editivpro",
  description: "Next.js portfolio site",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-white dark:bg-gray-900">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />   
          {children}   
          <Footer />  
        </ThemeProvider>
      </body>
    </html>
  )
}
