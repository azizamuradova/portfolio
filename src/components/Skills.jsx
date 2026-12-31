const skillGroups = [
  { name: 'Languages', items: 'JavaScript, TypeScript, HTML, CSS, SQL' },
  {
    name: 'Frontend',
    items: 'React, Next.js, React Router, Redux Toolkit, Tailwind CSS, Vite',
  },
  {
    name: 'Backend',
    items: 'Node.js, Express, PostgreSQL, REST APIs, JWT authentication',
  },
  { name: 'Tools', items: 'Git, GitHub, Docker, Postman' },
];

function Skills() {
  return (
    <section id='skills'>
      <h2>Skills</h2>
      {skillGroups.map((group) => (
        <div key={group.name}>
          <h3>{group.name}</h3>
          <p>{group.items}</p>
        </div>
      ))}
    </section>
  );
}

export default Skills;
