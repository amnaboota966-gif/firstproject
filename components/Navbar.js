import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <div>
      <header className="text-green-600 body-font bg-green-400 h-22  mt-0 items-center">
  <div className="container mx-auto flex flex-wrap p-4 flex-col md:flex-row mt-0">
    <a className="flex title-font font-medium items-center text-green-900 mb-16 md:mb-0 text-decoration-none mt-0" href='/'>
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-10 h-10 text-white p-2 bg-green-900 rounded-full" viewBox="0 0 24 24">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
      </svg>
      <span className="ml-3 text-3xl font-bold text-green-900">FirstProject</span>
    </a>
    <nav className="md:ml-auto flex flex-wrap items-center text-base justify-center text-green-900">
      <h5>
       <Link className="mr-5 hover:text-green-900 text-decoration-none font-bold bg-green-900 p-2 rounded" href="/about"><span className='text-green-400'>About</span></Link>
       <Link className="mr-5 hover:text-green-900 text-decoration-none font-bold bg-green-900 p-2 rounded" href="/gallery"><span className='text-green-400'>Gallery</span></Link>
       <Link className="mr-5 hover:text-green-900 text-decoration-none font-bold bg-green-900 p-2 rounded" href="/contactus"><span className='text-green-400'>Contactus</span></Link>
       <Link className="hover:text-green-900 text-decoration-none font-bold bg-green-900 p-2 rounded" href="/login"><span className='text-green-400'>Login</span></Link>
      </h5>
    </nav>

  </div>
</header>
</div>
  )
}

export default Navbar