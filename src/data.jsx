import projectOne from './assets/images/project1.png';
import projectTwo from './assets/images/project2.png';
import projectThree from './assets/images/project3.jpg';
import projectFour from './assets/images/project4.png';
import projectFive from './assets/images/project5.jpg';
import foodDraw from './assets/images/food-draw.png';
import llmTest from './assets/images/llm-test-gen.png';
import leanMeAI from './assets/images/lean-me-ai.jpeg';
import jobWatcherAI from './assets/images/discord-notifications.png';
import fuzzySearch from './assets/images/fuzzy-search.png';
import bandwithQoS from './assets/images/bandwidth-QoS.png';
import aboutImage from './assets/images/about3.JPG';

export const aboutData = {
    image: aboutImage,
    imageAlt: 'Chrismar celebrating his graduation',
    body: [
        "I am a Software Engineer and first-generation university graduate with both a Bachelor of Science and a Master of Science in Computer Science from the University of California, Irvine.",
        "I'm passionate about building software, solving complex problems, and bringing ideas to life. My experience includes developing and maintaining production software, building full-stack applications, and working with cloud infrastructure and distributed systems.",
        "During my graduate studies, I became especially interested in artificial intelligence, particularly large language models (LLMs) and their practical applications in software engineering. I enjoy exploring emerging technologies and continuously expanding my technical expertise."
    ],
    education: [
        {
            id: 1,
            title: 'Master of Science',
            field: 'Computer Science',
            university: 'UC Irvine',
            date: 'December 2025',
            featured: true
        },
        {
            id: 2,
            title: 'Bachelor of Science',
            field: 'Computer Science',
            university: 'UC Irvine',
            featured: false
        }
    ],
    skills: [
        {
            id: 'frontend',
            title: 'Frontend',
            technologies: [
                'React',
                'Next.js',
                'TypeScript',
                'JavaScript',
                'Tailwind CSS',
                'Vite'
            ]
        },
        {
            id: 'backend',
            title: 'Backend & APIs',
            technologies: [
                'Python',
                'FastAPI',
                'Java',
                'Spring Boot',
                'Node.js',
                'Express',
                'Pydantic'
            ]
        },
        {
            id: 'infrastructure',
            title: 'Data & Infrastructure',
            technologies: [
                'SQL',
                'PostgreSQL',
                'SQLite',
                'Docker',
                'Git',
                'GitHub Actions'
            ]
        },
        {
            id: 'ai-ml',
            title: 'AI & Machine Learning',
            technologies: [
                'PyTorch',
                'LLM Integration',
                'Deep Learning',
                'Gemini API'
            ]
        }
    ]
}

export const projectsData = [
    {
        id: 0,
        tier: 'featured',
        title: 'JobWatcher AI',
        description: 'An automated, AI-powered job discovery system that searches applicant tracking systems for remote software engineering opportunities, evaluates and ranks job compatibility using structured LLM outputs, and delivers personalized recommendations through Discord. Features persistent job deduplication, automated testing, and scheduled cloud execution.',
        github: 'https://github.com/chrismar303/job-watcher-ai/',
        tags: ['Python', 'Gemini API', 'Pydantic', 'SQLite', 'Pytest', 'GitHub Actions', 'Discord API'],
        status: 'Working MVP',
        image: jobWatcherAI,
        slug: 'job-watcher-ai'
    },
    {
        id: 1,
        tier: 'featured',
        title: 'LeanMe AI',
        description: 'Developing a full-stack, location-aware food discovery platform that helps users find meals based on nutritional goals and dietary preferences, with future support for AI-powered recommendations and personalized meal ranking.',
        resource: { 
            url: 'https://lean-me-ai.vercel.app/',
            label: 'Live Demo'
        },
        github: 'https://github.com/chrismar303/lean-me-ai/',
        tags: ['React', 'Next.js', 'TypeScript', 'Python', 'FastAPI', 'Tailwind CSS'],
        status: 'In Development',
        image: leanMeAI,
        slug: 'leanme-ai'
    },
    {
        id: 2,
        tier: 'graduate',
        status: 'Completed',
        date: 'June 2025',
        title: 'LLM-Based Concurrency Test Generation',
        description: 'Used Large Language Models to generate concurrency-focused test cases for lock-free data structures. Evaluated the ability of LLMs to uncover race conditions, ABA problems, and atomicity violations through multithreaded stress testing.',
        resource: {
            url: 'https://drive.google.com/file/d/1AZzVFy5-ID81UrxeHZVoGAaGUP02yZ6R/view?usp=sharing',
            label: 'View Report'
        },
        tags: ['C++20', 'Concurrency', 'LLMs'],
        image: llmTest
    },
    {
        id: 3,
        tier: 'graduate',
        status: 'Completed',
        date: 'March 2025',
        title: 'Distributed Wikipedia Fuzzy Search Engine',
        description: 'Built a distributed search engine capable of indexing and querying large-scale Wikipedia datasets. Developed frontend and backend services, load balancing, and distributed query execution on AWS.',
        resource: { 
            url: 'https://drive.google.com/file/d/1iM0V1bcnAr-0vM0ICqABHmmKx0LCKT_Y/view?usp=sharing',
            label: 'View Report'
        },
        tags: ['ReactJS', 'NodeJS', 'Express', 'AWS', 'EC2', 'Apache', 'Lucene'],
        image: fuzzySearch
    },
    {
        id: 4,
        tier: 'graduate',
        status: 'Completed',
        date: 'December 2025',
        title: 'ML-Based Network QoS Control',
        description: 'Explored machine learning approaches for adaptive network QoS control using Autoencoder and LSTM models. Evaluated performance under dynamic network conditions including congestion, latency, and packet loss.',
        resource: { 
            url: 'https://drive.google.com/file/d/1Bs46bxp_504GkU8mrkYrMQlJN4R7Se-o/view?usp=sharing',
            label: 'View Report'
        },
        tags: ['Python', 'Deep Learning', 'Networking'],
        image: bandwithQoS
    },
    {
        id: 5,
        tier: 'archived',
        title: 'Food Draw',
        description: 'A fun Vue 3 Application to help you and your buddies choose a great restaurant so you all can stop the fighting and start the eating.',
        github: 'https://github.com/chrismar303/food-of-luck',
        tags: ['Vue3', 'TailwindCSS', 'YelpAPI'],
        date: 'March 2023',
        image: foodDraw
    },
    {
        id: 6,
        tier: 'archived',
        title: 'COVID-19 Tracker', 
        description: 'A React Application that tracks global data pertaining to COVID-19. Also allows for country-specific inspection of data.\n', 
        resource: { 
            url: 'https://covid-19-tracker-e0dc2.firebaseapp.com/',
            label: 'Demo'
        },
        tags: ['React', 'CovidAPI', 'NewsAPI'],
        date: 'September 2020',
        image: projectOne 
    },
    {
        id: 7,
        tier: 'archived',
        title: 'FOODAR', 
        description: 'A NodeJS Fullstack Application that tracks a user’s list of establishments or restaurants the user would like to visit. When the logs in, establishments are listed in the order of closest proximity', 
        resource: { 
            url: 'https://hidden-retreat-20671.herokuapp.com/',
            label: 'Demo'
        },
        tags: ['NodeJs', 'EJS', 'TailwindCSS', 'HTML', 'CSS3', 'Mongoose', 'PassportJS', 'YelpAPI'],
        date: 'August 2020',
        image: projectTwo 
    },
    {
        id: 8,
        tier: 'archived',
        title: 'Stock ROI Projector', 
        description: 'A Python program that calculates the user’s Return On Investment (ROI) based on the user’s selected time interval and growth expectations.', 
        github: 'https://github.com/chrismar303/stock_projector',
        tags: ['Python'],
        date: 'October 2021',
        image: projectThree 
    },
    {
        id: 9,
        tier: 'archived',
        title: 'Class Tracker', 
        description: 'A Python program that uses the selenium library to automate the process of checking a class’ availability status.', 
        github: 'https://github.com/chrismar303/mtsac-class-tracker',
        tags: ['Python', 'BeautifulSoup', 'Selenium'],
        date: 'November 2021',
        image: projectFour 
    },
    {
        id: 10,
        tier: 'archived',
        title: 'Movie Showtimes Link Scraper', 
        description: 'A Python program that automates the process of finding all AMC movie showtimes based on a given zip code. Ticket purchase links and showtimes are saved onto a local file.', 
        github: 'https://github.com/chrismar303/movie_showtimes_scraper',
        tags: ['Python', 'Selenium'],
        date: 'September 2020',
        image: projectFive 
    },
]

export const timelineData = [
    {
        id: 1,
        date: 'Start',
        title: 'B.S. Computer Science',
        subtitle: 'UC Irvine'
    },
    {
        id: 2,
        date: '2022–2023',
        title: 'Software Engineer',
        subtitle: 'Applied Medical'
    },
    {
        id: 3,
        date: '2023–2025',
        title: 'M.S. Computer Science',
        subtitle: 'UC Irvine'
    },
    {
        id: 4,
        date: 'Present',
        title: 'Independent Development',
        subtitle: 'Building AI-powered software products',
        scrollTo: 'job-watcher-ai',
        current: true
    }
];

export const personalData = {
    phone: '1 (626) 460-0121',
    email: 'Chrismar303.dev@gmail.com',
    location: 'Southern California, USA',
    resume: 'https://drive.google.com/file/d/1S31tMcX92S0BgwREuemXpVarx83wS103/view?usp=sharing',
    github: 'https://github.com/chrismar303',
    linkedin: 'https://www.linkedin.com/in/christian-martinez303/'
}