function Header() {
  return (
    <header className='absolute top-0 left-0 z-10 w-full text-white'>
      <nav className='mx-auto flex max-w-6xl gap-6 px-6 py-4'>
        <a className='mr-auto' href='#intro'>
          Aziza
        </a>
        <a className='hover:underline' href='#about'>
          About
        </a>
        <a className='hover:underline' href='#projects'>
          Projects
        </a>
        <a className='hover:underline' href='#skills'>
          Skills
        </a>
        <a className='hover:underline' href='#contact'>
          Contact
        </a>
      </nav>
    </header>
  );
}

export default Header;
