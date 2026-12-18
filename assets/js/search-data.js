// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "Projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/Projects/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Publications in reversed chronological order. Also available on ORCID and Google Scholar.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "This is my CV.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-learning-coding",
          title: "Learning Coding",
          description: "A Collection of codes I wrote when learning to code and also the source from where I learned.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/Learning_Coding/";
          },
        },{id: "nav-game-room",
          title: "Game Room",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/game/";
          },
        },{id: "nav-gallery",
          title: "Gallery",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/gallery/";
          },
        },{id: "post-inside-the-heart-of-a-star-simulating-stellar-evolution-with-mesa",
        
          title: "Inside the Heart of a Star: Simulating Stellar Evolution with MESA",
        
        description: "A deep dive into stellar structure, theory, and hands-on simulation using MESA, with a focus on the Sun&#39;s evolution.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/stellar-evolution-mesa/";
          
        },
      },{id: "projects-hysteresis-loop-study",
          title: 'Hysteresis Loop Study',
          description: "A computational micromagnetic study of hysteresis behavior using Ubermag and OOMMF",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Hysteresis_Study/";
            },},{id: "projects-gpu-programming-using-openacc",
          title: 'GPU Programming Using OpenACC',
          description: "GPU acceleration of computational physics benchmarks and a 2D GRHD Fortran code using OpenACC",
          section: "Projects",handler: () => {
              window.location.href = "/projects/OpenACC_GRHD/";
            },},{id: "projects-stellar-atlas",
          title: 'Stellar Atlas',
          description: "A comprehensive digital atlas of stellar evolution using MESA simulations",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Stellar_Atlas/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6D%61%73%32%33%6D%73%30%39%36@%69%69%73%65%72%6B%6F%6C.%61%63.%69%6E", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/MadSc1ent1st96", "_blank");
        },
      },{
        id: 'social-instagram',
        title: 'Instagram',
        section: 'Socials',
        handler: () => {
          window.open("https://instagram.com/aniket_mishra_1009", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0007-1998-6227", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=wpmCbUgAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
