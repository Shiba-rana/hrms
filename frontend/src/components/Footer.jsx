import "react";
import { Link } from "react-router-dom";
import { CiFacebook, CiInstagram, CiTwitter, CiYoutube } from "react-icons/ci";

function Footer() {
  const links = [
    {
      title: "Navigation",
      items: [
        { name: "Home", to: "/" },
        { name: "About Us", to: "/about" },
        { name: "Rooms", to: "/rooms" },
        { name: "Restaurant", to: "/restaurant" },
      ],
    },
    {
      title: "Company",
      items: [
        { name: "Gallery", to: "/gallery" },
        { name: "Contact", to: "/contact" },
        { name: "Privacy Policy", to: "/privacy-policy" },
        { name: "Terms & Conditions", to: "/terms-and-conditions" },
      ],
    },
    {
      title: "Resources",
      items: [
        { name: "F.A.Q", to: "#" },
        { name: "Help Center", to: "#" },
        { name: "Admin / Staff Login", to: "/login", target: "_blank" },
      ],
    },
  ];

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap');
          
          *{
              font-family: "Geist", sans-serif;
          }
        `}
      </style>

      <footer className="bg-zinc-50 pt-15 px-4 sm:px-6 md:px-8 lg:px-20 border-t border-zinc-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 pb-12">
            <div className="flex-1 max-w-full lg:max-w-100">
              <div className="mb-6">
                <img src="/HR_logo.png" alt="HR Logo" className="h-20 w-auto" />
              </div>
              <p className="text-sm leading-7 text-zinc-500 mb-7 max-w-80">
                Experience luxury and comfort with our state-of-the-art hotel and restaurant management system. We provide bespoke hospitality services tailored to your needs.
              </p>
              <div className="flex gap-4">
                <CiFacebook size={30} className="text-zinc-500 hover:text-[#2124eb] transition-colors hover:scale-105 cursor-pointer"/>
                <CiTwitter size={30} className="text-zinc-500 hover:text-[#2b2929] transition-colors hover:scale-105 cursor-pointer"/>
                <CiInstagram size={30} className="text-zinc-500 hover:text-[#dd1c8d] transition-colors hover:scale-105 cursor-pointer"/>
                <CiYoutube size={30} className="text-zinc-500 hover:text-[#f81810] transition-colors hover:scale-105 cursor-pointer" />
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap flex-1 justify-between gap-8 w-full max-w-3xl">
              {links.map((link, index) => (
                <div key={index}>
                  <h3 className="text-base font-medium text-zinc-800 mb-6">
                    {link.title}
                  </h3>
                  <ul className="flex flex-col gap-3 list-none p-0">
                    {link.items.map((item, itemIndex) => (
                      <li key={itemIndex}>
                        {item.to.startsWith('/') ? (
                          <Link
                            to={item.to}
                            target={item.target || "_self"}
                            rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
                            className="text-sm text-zinc-500 hover:text-zinc-700 transition-colors"
                          >
                            {item.name}
                          </Link>
                        ) : (
                          <a
                            href={item.to}
                            target={item.target || "_self"}
                            rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
                            className="text-sm text-zinc-500 hover:text-zinc-700 transition-colors"
                          >
                            {item.name}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6 md:gap-16 py-9 max-w-6xl border-t border-zinc-200">
            <div className="flex items-start gap-2.5 flex-1">
              <div className="size-8 rounded-lg bg-zinc-100 border border-zinc-200 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.667 8.335c0 4.16-4.616 8.494-6.166 9.832a.83.83 0 0 1-1.002 0c-1.55-1.338-6.166-5.672-6.166-9.832a6.667 6.667 0 0 1 13.334 0" stroke="#45556c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M7.5 8.335 9.167 10 12.5 6.668" stroke="#45556c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h4 className="text-base font-medium text-zinc-800 mb-0.5">Address</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  123 Luxury Avenue, Suite 100<br />
                  New Delhi, India
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 flex-1">
              <div className="size-8 rounded-lg bg-zinc-100 border border-zinc-200 flex items-center justify-center">
                <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clipPath="url(#a)">
                    <path d="M10.95 13.115a.79.79 0 0 0 .96-.24l.282-.368a1.58 1.58 0 0 1 1.266-.633h2.375a1.583 1.583 0 0 1 1.584 1.583v2.375a1.583 1.583 0 0 1-1.584 1.583 14.25 14.25 0 0 1-14.25-14.25 1.583 1.583 0 0 1 1.584-1.583h2.375a1.583 1.583 0 0 1 1.583 1.583V5.54a1.58 1.58 0 0 1-.633 1.267l-.37.278a.79.79 0 0 0-.232.976 11.1 11.1 0 0 0 5.06 5.054" stroke="#45556c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </g>
                  <defs><clipPath id="a"><path fill="#fff" d="M0 0h19v19H0z" /></clipPath></defs>
                </svg>
              </div>
              <div>
                <h4 className="text-base font-medium text-zinc-800 mb-0.5">Phone</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">+91 9876543210</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 flex-1">
              <div className="size-8 rounded-lg bg-zinc-100 border border-zinc-200 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="m18.333 5.832-7.492 4.773a1.67 1.67 0 0 1-1.674 0l-7.5-4.773" stroke="#45556c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16.667 3.332H3.333c-.92 0-1.666.746-1.666 1.667v10c0 .92.746 1.666 1.666 1.666h13.334c.92 0 1.666-.746 1.666-1.666v-10c0-.92-.746-1.667-1.666-1.667" stroke="#45556c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h4 className="text-base font-medium text-zinc-800 mb-0.5">Email</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">contact@hrmsluxury.com</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 py-4 border-t border-zinc-200">
            <p className="text-sm text-zinc-500">
              &copy; {new Date().getFullYear()} HRMS. All Rights Reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-5 md:gap-9">
              <Link to="/privacy-policy" className="text-sm text-zinc-500 hover:text-zinc-700 transition-colors">Privacy Policy</Link>
              <Link to="/terms-and-conditions" className="text-sm text-zinc-500 hover:text-zinc-700 transition-colors">Terms & Conditions</Link>
              <Link to="/about" className="text-sm text-zinc-500 hover:text-zinc-700 transition-colors">About Us</Link>
              <Link to="/contact" className="text-sm text-zinc-500 hover:text-zinc-700 transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
