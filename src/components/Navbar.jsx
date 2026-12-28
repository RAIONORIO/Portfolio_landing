import { useState } from "react"

export default function Navbar({ setPage, menu }) {
  const [open, setOpen] = useState(false)

  const itens = [
    { page: 'home', rotulo: menu.home },
    { page: 'about', rotulo: menu.about },
    { page: 'resume', rotulo: menu.resume },
    { page: 'portfolio', rotulo: menu.portfolio },
  ]

  const handleClick = (page) => {
    setPage(page)
    setOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 w-full bg-white text-black z-50 shadow-sm">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="logo-glitch" data-text={menu.logo}>
          {menu.logo}
        </h1>

        <nav className="hidden md:flex gap-8 text-sm font-medium">
          {itens.map((item) => (
            <button
              key={item.page}
              onClick={() => setPage(item.page)}
              className="glitch-btn"
              data-text={item.rotulo}
            >
              {item.rotulo}
            </button>
          ))}
        </nav>

        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ⋮
        </button>

      </div>

      {open && (
        <div className="md:hidden bg-white text-black px-6 pb-6 flex flex-col gap-4 shadow-md">
          {itens.map((item) => (
            <button
              key={item.page}
              onClick={() => handleClick(item.page)}
              className="glitch-btn text-left"
            >
              {item.rotulo}
            </button>
          ))}
        </div>
      )}

    </header>
  )
}
