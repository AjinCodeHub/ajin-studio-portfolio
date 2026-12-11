PROFILE_DATA = {
    "name": "AJIN A J",
    "roles": [
        "Full-Stack Developer",
        "AI/ML Engineer",
        "Python & React Developer",
        "AI-Assisted Developer",
        "Backend Developer",
    ],
    "headline": "Building reliable Python backends, reactive interfaces, and practical AI systems.",
    "bio": (
        "I'm Ajin A J, a Python Full Stack Developer with hands-on experience in Python, Django, "
        "Django REST Framework, React.js and REST API development. I'm passionate about building "
        "practical software solutions and exploring AI/ML technologies, especially LLM integration, "
        "RAG systems and AI-powered applications. I also use AI-assisted development tools such as "
        "Cursor, GitHub Copilot, ChatGPT and Claude to turn ideas into working software. I'm currently "
        "looking for opportunities as a Python Developer, Full Stack Developer or AI-focused Software "
        "Developer where I can contribute and grow."
    ),
    "location": "Bengaluru, Karnataka, India",
    "hero_base": "Bengaluru, India",
    "core_stack": "Python · Django · React",
    "ai_focus": "RAG · pgvector · LLMs",
    "availability": "Open to Work – Full-time opportunities",
    "work_preference": "On-site, Hybrid or Remote",
    "open_to_relocation": True,
    "preferred_roles": [
        "Python Developer",
        "Django Developer",
        "Full Stack Developer",
        "Backend Developer",
        "AI Application Developer",
    ],
    "contact": {
        "email": "ajinjayaprakash30@gmail.com",
        "linkedin": "https://www.linkedin.com/in/ajin31/",
        "github": "https://github.com/AjinCodeHub",
    },
    "resume": {
        "label": "Download Resume",
        "filename": "Ajin_AJ_Python_Django_Developer(2).pdf",
        "download_url": "/api/resume/download/",
    },
}

SKILLS_DATA = [
    {
        "category": "Languages",
        "items": ["Python", "JavaScript", "SQL", "HTML", "CSS"],
    },
    {
        "category": "Backend",
        "items": [
            "Django (MVT)",
            "Django REST Framework (DRF)",
            "RESTful APIs",
            "Django ORM",
            "JWT Authentication",
            "RBAC",
        ],
    },
    {
        "category": "Databases",
        "items": ["PostgreSQL", "MySQL", "SQLite", "pgvector"],
    },
    {
        "category": "AI & LLM",
        "items": ["RAG", "Semantic Search", "LLM API Integration", "Gemini Embeddings", "Groq LLM"],
    },
    {
        "category": "AI-Assisted Development",
        "items": ["Vibe Coding", "Prompt Engineering", "AI Code Generation", "AI-Assisted Debugging"],
    },
    {
        "category": "Tools",
        "items": [
            "Cursor",
            "GitHub Copilot",
            "ChatGPT",
            "Claude",
            "Gemini",
            "Git",
            "GitHub",
            "Postman",
            "VS Code",
            "Grok",
        ],
    },
    {
        "category": "Testing & Docs",
        "items": ["Postman", "API Documentation", "Git Workflow", "Code Review"],
    },
]

PROJECTS_DATA = [
    {
        "id": "voiceos",
        "title": "VoiceOS – AI-Powered Voice Calling Assistant",
        "category": "AI & Real-Time Systems",
        "featured": True,
        "summary": (
            "An AI-powered voice calling platform supporting automated inbound and outbound "
            "browser-based calls with real-time status synchronization and contextual memory."
        ),
        "highlights": [
            "Real-time call management, incoming call notifications, and live status sync using Django Channels & WebSockets.",
            "Integrated Groq LLM for context-aware conversations, Faster-Whisper for STT, and Piper for TTS with WebRTC VAD.",
            "PostgreSQL-backed call & conversation history with user-specific contextual memory for returning callers.",
            "Responsive React + Vite dashboard for user management, call monitoring, and conversation tracking via DRF.",
        ],
        "tech_stack": [
            "React.js",
            "Vite",
            "Python",
            "Django REST Framework",
            "PostgreSQL",
            "Django Channels",
            "WebSockets",
            "Groq LLM",
            "Faster-Whisper",
            "Piper TTS",
            "WebRTC VAD",
        ],
        "github_url": "https://github.com/AjinCodeHub/Ai-VoiceAssistant",
    },
    {
        "id": "arvo",
        "title": "ARVO – AI-Powered RAG Chatbot",
        "category": "AI / RAG & Vector Search",
        "featured": True,
        "summary": (
            "Full-stack RAG chatbot with multi-turn conversations, JWT authentication, PDF ingestion, "
            "semantic vector search, streaming responses, and source citations."
        ),
        "highlights": [
            "Implemented Retrieval-Augmented Generation with Gemini Embeddings, pgvector similarity search, and Groq LLM.",
            "Secure document pipeline with PDF processing, text chunking, vector embedding storage, and user-level isolation.",
            "Responsive React dashboard integrated with Django REST Framework for document and conversation management.",
        ],
        "tech_stack": [
            "React.js",
            "Django REST Framework",
            "PostgreSQL",
            "pgvector",
            "Gemini Embeddings",
            "Groq LLM",
            "JWT",
        ],
        "github_url": "https://github.com/AjinCodeHub/Ai_Chat_Bot",
    },
    {
        "id": "django-blog",
        "title": "Django Blog Application",
        "category": "Full-Stack Web",
        "featured": False,
        "summary": (
            "Multi-role publishing platform with role-based access control, full post/category CRUD, "
            "automated slugs, media uploads, and validated comments."
        ),
        "highlights": [
            "Role-based access control (Admin, Manager, Editor, Author) via Django Groups, Permissions, and custom authorization.",
            "Full CRUD for posts and categories with automated slug generation, media uploads, and Django ORM modeling.",
            "Secure comment system with server-side validation.",
        ],
        "tech_stack": ["Python", "Django", "SQLite", "HTML", "CSS", "JavaScript"],
        "github_url": "https://github.com/AjinCodeHub/Django_Blog",
    },
    {
        "id": "user-auth-module",
        "title": "User Authentication Module",
        "category": "Security & Auth",
        "featured": False,
        "summary": (
            "Reusable Django authentication and profile management module with session security and "
            "mobile-first responsive templates."
        ),
        "highlights": [
            "Registration, login, and logout workflows powered by Django Auth and session management.",
            "Profile picture upload handling and a clean, mobile-first responsive UI.",
        ],
        "tech_stack": ["Python", "Django", "HTML5", "CSS3", "JavaScript", "SQLite"],
        "github_url": "https://github.com/AjinCodeHub/Django_Blog",
    },
    {
        "id": "contact-management",
        "title": "Contact Management System",
        "category": "Backend & SQL",
        "featured": False,
        "summary": (
            "Lightweight CRUD backend built purely with Python and raw SQL (no ORM), emphasizing "
            "parameterized queries, validation, and safe transactions."
        ),
        "highlights": [
            "Implemented full CRUD operations using raw SQL without ORM abstraction.",
            "Strict input validation and exception handling for safe SQLite database transactions.",
        ],
        "tech_stack": ["Python", "SQLite", "Raw SQL"],
        "github_url": "https://github.com/AjinCodeHub/Contact-Management-System",
    },
]

EXPERIENCE_DATA = [
    {
        "id": "cube-ai-intern",
        "role": "Backend Developer Intern",
        "type": "Internship",
        "company": "Cube AI Solutions Tech Pvt Ltd",
        "location": "Erode, Tamil Nadu",
        "period": "July 2026 – Present",
        "current": True,
        "highlights": [
            "Develop and maintain backend services and REST APIs for full-stack applications, implementing authentication, RBAC, database operations, and business logic.",
            "Integrate AI/LLM APIs and build chatbot functionality for retrieving and analyzing application data through natural-language queries.",
            "Convert product requirements into working features, collaborating with frontend, product, and technical teams to integrate APIs and resolve issues.",
            "Debug, test, and optimize APIs and database queries to improve application performance.",
            "Apply AI-assisted development with Cursor, GitHub Copilot, and LLM-based tools to accelerate feature delivery, maintain code documentation, and participate in code reviews.",
        ],
    },
    {
        "id": "quest-innovative-intern",
        "role": "Python Full Stack Developer Intern",
        "type": "Internship",
        "company": "Quest Innovative Solutions Pvt Ltd",
        "location": "Calicut, Kerala",
        "period": "July 2024 – Jan 2025",
        "current": False,
        "highlights": [
            "Developed backend services with Python and Django across 4+ full-stack web applications delivered end-to-end, working closely with frontend developers.",
            "Designed RESTful APIs for frontend–backend communication, applying OOP and modular design to build reusable, maintainable components.",
            "Built a user authentication system (registration, login, session management, secure password handling) with backend input validation and resolved access-control defects before production.",
        ],
    },
]

