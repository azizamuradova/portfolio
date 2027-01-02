function Intro() {
  return (
    <section
      id='intro'
      className='relative flex min-h-screen items-center justify-center bg-[url(/hero.jpg)] bg-cover bg-center text-white'
    >
      <div className='absolute inset-0 bg-black/60'></div>

      <div className='relative px-6 text-center'>
        <h1 className='text-6xl font-light'>Aziza Makhkamova</h1>
        <p className='mt-4'>Software Engineer | Denver, Colorado</p>
        <p className='mt-4'>
          I'm a full-stack software engineer and a former translator. I speak
          English, Russian, and Uzbek, and I build web apps with React, Node.js,
          and PostgreSQL.
        </p>
      </div>
    </section>
  );
}

export default Intro;
