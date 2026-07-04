import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTopButton from './ScrollToTopButton'

function Layout() {
  return (
    // for all devices responsive, flex-col to stack navbar, main and footer vertically, min-h-screen to make sure footer is at the bottom of the page max-w-7xl
    <div className="min-h-screen flex flex-col relative">
      {/* Navbar */}
      <Navbar />
      
      <main className=" ">
        <Outlet />
      </main>
      {/* Scroll to Top Button */}
      <ScrollToTopButton />
      {/* Footer */}
      <Footer />
    </div>
  )
}

export default Layout