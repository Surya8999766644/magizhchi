function About() {
  return (
    <section className="page about">

      <h1 className="section-title">
        About <span>Me</span>
      </h1>

      <div className="about-content">

        <div>
          <h2>Who Am I?</h2>

          <p>
            I am Surya Ram, a passionate and dedicated
            Java Developer interested in building
            innovative and responsive web applications.
          </p>

          <p>
            I enjoy learning new technologies and
            developing applications using Java,
            React, JavaScript and databases.
          </p>

          <p>
            I also have an understanding of business
            requirements and enjoy developing software
            solutions based on customer needs.
          </p>

          <h2>Education</h2>

          <ul>
            <li>BSc Aiml - Completed</li>
        
          </ul>

          <h2>My Goal</h2>

          <p>
            To become a skilled Full Stack Developer
            and create useful software applications.
          </p>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
            alt="Developer workspace"
          />
        </div>

      </div>

    </section>
  );
}

export default About;