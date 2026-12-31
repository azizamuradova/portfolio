function Header() {
  return (
    <header className='border-b border-accent/20'>
      <nav className='mx-auto flex max-w-4xl gap-6 px-6 py-4'>
        <a className='hover:text-accent' href='#projects'>
          Projects
        </a>
        <a className='hover:text-accent' href='#skills'>
          Skills
        </a>
        <a className='hover:text-accent' href='#contact'>
          Contact
        </a>
      </nav>
    </header>
  );
}

export default Header;
