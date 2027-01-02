const facts = [
  {
    label: 'Training',
    text: 'Fullstack Academy, Software Engineering Immersive, 2026',
  },
  {
    label: 'Degree',
    text: 'BA in English Philology, World Languages University, Tashkent',
  },
  { label: 'Location', text: 'Denver, Colorado' },
];

function About() {
  return (
    <section id='about' className='mx-auto max-w-6xl px-6 py-24'>
      <h2 className='text-4xl font-light'>About me</h2>
      <p className='mt-6 max-w-2xl text-lg'>
        I'm a full-stack software engineer and a former translator. I speak
        English, Russian, and Uzbek, and I build web apps with React, Node.js,
        and PostgreSQL.
      </p>
      {facts.map((fact) => (
        <div
          key={fact.label}
          className='mt-4 flex gap-6 border-t border-ink/20 pt-4'
        >
          <span className='w-24 text-ink/60'>{fact.label}</span>
          <span>{fact.text}</span>
        </div>
      ))}
    </section>
  );
}
export default About;
