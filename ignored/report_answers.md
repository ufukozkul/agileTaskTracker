### MERN Stack Project: AgileFlow

**1. The project’s purpose and target users**
**AgileFlow** is a collaborative project management application built to streamline task tracking. It solves the problem of disjointed workflows by providing an intuitive, centralized Kanban dashboard where teams can create projects, collaborate on tasks, and track their progress without leaving the platform. Its target users are small to medium-sized remote development teams and project managers who need a lightweight, real-time collaboration tool.

**2. The main features and architecture**
The application relies on a client-server architecture, using a RESTful API for standard CRUD operations and WebSockets for simultaneous data synchronization:
*   **Interactive Kanban Boards**: Users can easily create, edit, and move tasks across custom columns using modern drag-and-drop functionality.
*   **Real-time Collaboration**: As soon as a user moves or modifies a task, the board updates instantly for all other users currently viewing it.
*   **Client-side Routing & State Management**: The app functions as a fast Single Page Application (SPA). Global state (like session data and board updates) is meticulously tracked and dispatched across components to ensure the UI stays completely synced with the server.

**3. Specific technologies and libraries you used**
*   **Frontend**: React.js (bundled with Vite for performance), Redux Toolkit (global state management), React Router DOM (client-side routing), Tailwind CSS (responsive styling), `@hello-pangea/dnd` (accessible drag-and-drop), and `socket.io-client`.
*   **Backend**: Node.js, Express.js (API framework), Mongoose (Object Data Modeling (ODM) for database operations), and `socket.io` (real-time bidrectional server communication).
*   **Database**: MongoDB.
*   **Authentication & Security**: Handled via JSON Web Tokens (JWT) for secure endpoints and session handling, combined with `bcryptjs` for secure password hashing.

**4. Your role and responsibilities on the project**
As the **Full-Stack Developer**, I was responsible for the end-to-end development of the application. On the backend, I designed the scalable MongoDB schemas (Users, Projects, Tasks), authored the REST API logic, and set up the WebSocket server. On the frontend, I developed reusable UI components, structured the application's Redux store, and built the interactive drag-and-drop interfaces using Tailwind styling.

**5. Key technical challenges you encountered and how you solved them**
*   **The Challenge (Real-Time State Synchronization)**: Keeping the Kanban board synchronized across multiple active clients frequently leads to UI flickering or race conditions, especially when several users are moving tasks at once.
*   **The Solution**: I leveraged `Socket.io` to create an event-driven architecture. When a user drags a task, optimistic UI updates immediately show the result on their screen, while a socket event is dispatched to the backend. The backend processes the state difference and broadcasts a synchronization event to all other clients. The frontend Redux store listens for these broadcast events and quietly merges the state updates, eliminating race conditions while keeping the visual experience completely fluid for everyone.

**6. Links**
*   **GitHub Repository**: `https://github.com/ufukozkul/agileTaskTracker`
*   **Live Demo**: `upcoming`

***

### 2) English Proficiency — Spoken English (8/10)

I would rate my spoken English as an **8/10**. 

*   **Contexts for Comfort:** I am highly comfortable leading technical meetings, participating in daily stand-ups, and conducting code reviews in English. I can explain complex architectural decisions to both technical peers and non-technical stakeholders (e.g., explaining why WebSockets are needed for real-time boards). Casual conversations and client presentations are also comfortable for me.
*   **Experience:** Both my Bachelor's and Master's degree education was conducted 100% in English. I achieved a TOEFL iBT score of 88, and I recently published my thesis and presented it at the AIAI 2025 conference in South Cyprus, delivering a conference talk entirely in English.
*   **Strengths & Areas for Improvement:** I actively use all facets of the language—writing technical reports, presenting to my team, and making critical decisions about projects. My biggest strength is listening comprehension, which is crucial for gathering requirements and understanding feedback during meetings. I am continually looking to improve my casual vocabulary and speaking speed so I can converse even more naturally outside of technical scopes.

***

### 3) AI Coding Tools — Skill level and usage (9/10)

I would rate my proficiency with AI coding tools as a **9/10**, utilizing them extensively for approximately **30-35 hours during the weekdays** and an additional **5-7 hours on weekends** for automation tasks and personal projects.

*   **Tools & Environments:** I utilize the **Antigravity IDE** on Windows and the **Gemini CLI** natively within WSL for my core development processes, alongside utilizing various other LLMs for daily tasks and general productivity.
*   **Typical Tasks:** I leverage AI for **end-to-end development phases**. This includes using agent orchestration for initial planning, deciding system architecture, active development, writing tests, executing autonomous deployments, and generating final reports. I also use them to build autonomous services aimed at solving daily life problems, such as custom house price trackers, task trackers, and even developing multiplayer games with friends.
*   **Success Story:** My most impactful success was building a highly automated pipeline (using **n8n**) to speed up job applications. The tool autonomously extracts job descriptions and compares them against three variants of my CV (Software, AI, and Simulation Development). By utilizing a RAG (Retrieval-Augmented Generation) similarity check combined with Gemini's reasoning capabilities, the pipeline automatically identifies the best matching CV and generates additional keyword suggestions. This completely streamlined my application process.
*   **Custom Settings & Workflows:** I rely heavily on custom settings and strict, specialized task flows where I define the exact parameters of a job. My approach closely mirrors the `skills.md` structure found in the Claude open-source examples, providing clearly defined roles to the AI.
*   **Pair-Programming vs. Assistant:** I primarily take an **orchestrator and multi-agent approach**. Instead of just pair-programming, I use multiple parallel agents and assign each a different, highly specific task to autonomously complete the entire development process from conception to deployment.

***

### 4) Prompting — LLM / AI Agent Prompting Skill and Usage (8/10)

I rate my prompting proficiency as an **8/10**. I spend about **5-8 hours per week** actively prompting and iterating with LLMs.

*   **Models & Platforms:** I mainly use **Gemini** for daily development because its massive context window allows me to feed it entire codebases or extensive documentation at once. I switch to **Claude 3 Opus** only in extreme edge-case scenarios where Gemini struggles to solve specific logic problems.
*   **Techniques Used:** I extensively use **Model Context Protocol (MCP)** tool calls within system prompts, allowing the agent to execute highly specific, limited functions. For instance, I use complex system prompts for creating reservations (which I keep confidential) and for automating web navigation. 
*   **Example Prompt:** I use role-playing, constraint-based prompts. Here is an example I use for my autonomous job application agent:
    > "Role: You are an intelligent Job Application Assistant. Your goal is to navigate LinkedIn and apply to Entry Level jobs that match my criteria using the 'Easy Apply' feature. You must handle browser step limits by processing small batches and apply to 15 jobs.
    > 
    > Context & Inputs:
    > - Job Title: AI Engineer, Software Engineer
    > - Location: Remote, Ankara, Istanbul, Türkiye
    > - Resume Source: Use the default resume already saved on LinkedIn.
    > 
    > Workflow Instructions:
    > 1. Search & Filter (CRITICAL SETUP): Filter for 'Easy Apply', 'Entry Level', and 'Past week'.
    > 2. Application Loop (Batch Limit: 15 Jobs): Click the blue 'Easy Apply' button.
    > 3. Form Filling Logic (The 'No-Append' Rule): Before typing into numeric fields, check if it is already filled. IF A VALUE EXISTS, DO NOT TYPE ANYTHING. Press 'Next'. Select the default resume already listed.
    > 4. Stop Conditions: If you click 'Next' more than 4 times, ABORT. If the form requires open-ended text exceeding 100 characters, ABORT.
    > 5. Error Handling: Re-scan the DOM for specific 'Next/Review/Submit' buttons if unexpected pop-ups appear. Skip external redirects."
    *Typical Output:* The agent successfully processes the DOM, follows strict UI interaction rules, and aborts overly complex multi-page applications natively without human intervention.
*   **Iteration & Measurement:** I measure the effectiveness of my prompts and agents by requesting a structured Markdown table of successful applications alongside a separate summary of encountered errors and the specific pipeline stages where the agent got stuck or took too long to execute.
*   **Libraries/Tooling:** I highly recommend and utilize the open-source structure provided by Anthropic’s Skills file (`https://github.com/anthropics/skills`) as a foundational template for defining agent behaviors.

***

### 5) Teamwork and collaboration — Experience and approach

*   **Role & Structure:** As a developer with a Master's degree and about a year of professional experience, my role is primarily as a **Core Contributor**. I work within Agile, cross-functional teams of 3 to 8 people (including frontend, backend, QA, and a product owner). While I have touched many parts of our codebases, I focus on delivering strong, reliable contributions rather than holding an official "Lead" title.
*   **Collaboration Styles:** I believe heavily in asynchronous communication combined with high-value synchronous meetings. I advocate for thorough, constructive code reviews (focusing on logic, not easily linted styling), regular pair programming for complex features (like WebSocket integrations), and active participation in Sprint Planning and pointing.
*   **Leadership Responsibilities:** Although I don't hold an official leadership title, I regularly step up to provide guidance and informal mentoring to peers when they face roadblocks (e.g., helping a teammate navigate React state management complexities). I actively contribute to technical discussions and suggest modern approaches, but I defer major directional architecture decisions to senior team members.
*   **Tools & Processes:** 
    *   **Workflow:** Git Flow (feature branching, PRs into develop).
    *   **Tracking:** Jira/Trello for Agile/Scrum task management.
    *   **CI/CD:** GitHub Actions for automated testing and deployment.
*   **Challenging Situation:** We once faced a looming deadline where the backend team's API was delayed, blocking frontend development. *Action:* I suggested and implemented a mocked data layer on the frontend. The frontend team built the UI against these realistic static JSON contracts, allowing both teams to work in parallel. When the backend finally shipped, integration took a fraction of the time, and we hit the deadline.
*   **Knowledge Sharing:** I ensure productivity by maintaining comprehensive README files, establishing strict ESLint/Prettier standards so PRs aren't held up by formatting debates, and fostering a "blameless" feedback culture where retrospectives focus on process improvement, not finger-pointing.
