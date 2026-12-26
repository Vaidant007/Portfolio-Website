import AboutImg from '../../assets/Screenshot20.png'
import Screen from '../../assets/Screenshot23.png'
import Screen1 from '../../assets/Screenshot38.png'
import Screen2 from '../../assets/Screenshot26.png'
import mcpImage from '../../assets/claude.png'
import portfolioImage from '../../assets/homee.png'
export const projects = [
    {
      id: 1,
      project_name: "AI Trip Planner",
      project_desc:
        "An AI-powered travel planner that helps users choose destinations, find hotels, and generate optimized trip schedules with real-time data. 🚀",
      tech_stack: ["React.js", "Gemini API", "Tailwind CSS", "Google Places API"],
      project_image: AboutImg,
      githubLink: "https://github.com/Vaidant007/Ai-Trip-planner",
      project_url: "https://ai-trip-planner-h3ry.vercel.app/",
    },
   
  
  
    {
      id: 2,
      project_name: "TestLink – MCP Assessment Platform",
      project_desc:
        "Remote MCP server over Streamable HTTP: AI apps connect to it over the web and use its tools. 🤖",
      tech_stack: ["Next.js", "Firestore", "MCP", "Zod", "Vercel"],
      project_image: mcpImage, // Replace with the actual image path for this project
      project_url: "https://testlink-tau-one.vercel.app",
      githubLink: "https://github.com/Vaidant007/testlink",
      
    },

    {
      id: 1,
      project_name: "Movie Streaming Platform",
      project_desc: "A responsive movie streaming platform with real-time movie data from TMDB API and user authentication for secure access. 🎬",
      tech_stack: ["React.js", "TMDB API", "Firebase"],
      project_image: Screen,
      githubLink: "https://github.com/Vaidant007/Online-movie-streaming-platform",
      project_url: "https://online-movie-streaming-platform.vercel.app/",
     
    },

    {
      id: 2,
      project_name: "URL Shortener",
      project_desc:
        "A web-based URL shortener that generates compact, shareable links and creates QR codes for quick access. 🔗",
      tech_stack: ["DSA","HTML", "CSS", "Javascript", ],
      project_image: Screen2, // Replace with the actual image path for this project
      project_url: "https://url-shortner-2-bpzj.onrender.com/",
      githubLink: "https://github.com/Vaidant007/Url-Shortner",
      
    },
    {
  id: 1, // use a number no other project has
  project_name: "Portfolio Website",
  project_desc:
    "A responsive one-page portfolio with smooth-scroll navigation that showcases my skills, projects and experience, with a downloadable CV. 💼",
  tech_stack: ["React.js", "Vite", "Tailwind CSS", "Responsive Web Design"],
  project_image: portfolioImage,
  githubLink: "https://github.com/Vaidant007/Portfolio-Website",
  project_url: "https://portfolio-website-beryl-two-57.vercel.app",
},
  ];
  