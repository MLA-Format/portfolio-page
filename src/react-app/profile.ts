// Hardcoded information.
export const PROMPT_USER = 'user@mlacae'

export const PROFILE = {
  name: 'Mason Alcock',
  role: 'Data Entry Specialist',
  location: 'Florida',
  skills: ['Python', 'SQL', 'React'], // Only shown on the link preview image.
  site: 'mlacae.com', // Only shown on the link preview image.
  about: `Hey there, I am Mason! I originally wanted to go into the culinary arts, but I found a love for coding in a game development class in high school.

I am currently a Data Entry Specialist with 4 years of experience and a strong passion for automating and improving systems through code where possible. As a data entry specialist, I taught myself Python, SQL, and HTML to build tools to automate data workflows. One of my proudest accomplishments is writing a program to automate product information retrieval and updates.

Outside of work, I finished my bachelor's degree in computer science at the University of Central Florida, where I deepened my programming knowledge through personal projects and coursework. I have completed classes such as Technical Writing, Computer Science I and II, Enterprise Computing, Programming Languages, Cloud Computing Management, and Operating Systems. I also took Senior Design and worked within a team on AchieveUp, a website that integrates with Canvas LMS to help teachers and students resolve student skill deficits. I contributed as both a backend developer and a project manager on AchieveUp.

I love writing code and solving problems, especially when it challenges me to think critically and dig deeper. I am always curious about how things work, from the structure of SQL databases to the physical design of SSDs, and I enjoy exploring the "why" behind the tools and technologies I use. Whether experimenting with code or diving into low-level systems, I am driven by a genuine fascination with complexity.

With the rising use of artificial intelligence, I have been enjoying the process of diagramming systems before utilizing A.I. to assist in building them. Hand-sketching user interfaces, thoroughly documenting backend processes, and creating system architecture diagrams have helped me both understand systems better and improve my efficiency. Focusing on prompting using specifications and Markdown file formatting has also helped me to receive better results when using A.I.
`, // Line breaks are kept
  headshot: 'headshot.png' as string | null, // R2 key.
  resume: '/resume.pdf' // URL; the worker serves it from R2 key "resume.pdf".
}
