export const PORTFOLIO_DATA = {
  system: {
    brand: "ARES",
    status: "ONLINE",
    systemTag: "PORTFOLIO SYSTEM / 2026",
    unitId: "JM-01",
    systemMessage: "Welcome back, Program.",
    heroLabel: "ARES // GRID ONLINE",
    availabilityBadge: "OPEN TO WORK · READY TO RELOCATE",
    bootText: "INITIALIZING ARES GRID INTERFACE...",
  },
  navItems: [
    { id: "home", num: "01", label: "HOME" },
    { id: "about", num: "02", label: "ABOUT" },
    { id: "skills", num: "03", label: "SKILLS" },
    { id: "projects", num: "04", label: "PROJECTS" },
    { id: "education", num: "05", label: "EDUCATION" },
    { id: "contact", num: "06", label: "CONTACT" },
  ],
  hero: {
    greeting: "HELLO, I'M JAI MUKESH R.C.",
    role: "ROBOTICS & AI ENGINEER IN THE MAKING.",
    tagline: "Building Intelligent Machines. Exploring Robotics. Creating the Future.",
    subtext: "Exploring intelligent machines, autonomous systems and the future of robotics.",
    gratitudeNote: "Thank you for your time — I truly appreciate you exploring my work.",
    // Replace null with "./assets/profile.jpg" once you add your real photograph
    profilePhotoUrl: "./assets/profile.png",
    profilePhotoAlt: "Jai Mukesh R.C — Robotics and Automation Engineering Student",
  },
  about: {
    paragraphs: [
      "I am a second-year Robotics and Automation Engineering student at Dhaanish Chennai College of Engineering, passionate about robotics, artificial intelligence, automation, and emerging technologies.",
      "I am continuously developing my technical skills through practical learning, engineering design, and hands-on projects. My interests include robotic systems, machine learning, autonomous robots, and intelligent automation.",
      "My goal is to become a skilled Robotics and AI Engineer and contribute to innovative technologies that solve real-world problems.",
    ],
    languages: ["English", "Tamil", "Sourashtra", "Hindi (Basics)"],
    strengths: [
      "Technical Curiosity & Innovation",
      "Problem-Solving Mindset",
      "Leadership & Team Collaboration",
      "Continuous Learning & Adaptability",
      "Self-Motivation & Initiative",
      "Ambitious and Goal-Oriented Mindset",
    ],
  },
  skills: [
    {
      category: "Programming",
      items: [
        { name: "Python (Advanced)", tag: "Programming" },
        { name: "C++ (Advanced)", tag: "Programming" },
        { name: "C", tag: "Programming" },
      ],
    },
    {
      category: "Robotics and Electronics",
      items: [
        { name: "Arduino", tag: "Electronics" },
        { name: "ROS 2", tag: "Robotics" },
      ],
    },
    {
      category: "CAD and Engineering",
      items: [
        { name: "Fusion 360", tag: "3D CAD" },
        { name: "AutoCAD", tag: "Design" },
        { name: "MATLAB", tag: "Engineering" },
      ],
    },
    {
      category: "Other Tools",
      items: [
        { name: "Microsoft Excel", tag: "Productivity" },
        { name: "Orange", tag: "Data Mining" },
      ],
    },
  ],
  projects: [
    {
      id: "quadruped-robot-dog",
      number: "01",
      title: "QUADRUPED ROBOT DOG",
      status: "Currently Developing",
      isOngoing: true,
      has3DViewer: true,
      description:
        "Developing a four-legged robotic system with a 12-DOF mechanism and ESP32-based control architecture. The project focuses on mechanical design, robotic movement, electronics integration and autonomous capabilities, with the goal of assisting visually impaired people.",
      highlights: [
        "12 Degrees of Freedom (12-DOF) articulated leg mechanism.",
        "ESP32-based embedded control architecture.",
        "Mechanical design and assembly modeled in Fusion 360.",
        "Servo-based actuation for multi-joint locomotion.",
        "Autonomous robotics concept intended to assist visually impaired people.",
      ],
      disclaimer:
        "Ongoing engineering development project — mechanical CAD and control architecture are actively being iterated.",
      repoUrl: "https://github.com/jaimukesh205-web/Quadruped-Robot-Dog",
      images: [
        {
          src: "./assets/projects/quadruped-stance-iso.png",
          caption: "Fusion 360 CAD Assembly — Isometric Stance",
        },
        {
          src: "./assets/projects/quadruped-open-bay.png",
          caption: "Internal Electronics Bay & Chassis Layout",
        },
        {
          src: "./assets/projects/quadruped-esp32-closeup.png",
          caption: "ESP32 Control Architecture Integration",
        },
        {
          src: "./assets/projects/quadruped-guide-handle.png",
          caption: "Assistive Guide Handle Concept (Fusion 360)",
        },
      ],
    },
    {
      id: "warehouse-process-constraints",
      number: "02",
      title: "WAREHOUSE SIMULATION — PROCESS CONSTRAINTS",
      status: "Completed (SWYNEX Internship Task 1)",
      isOngoing: false,
      has3DViewer: false,
      description:
        "Built a deterministic warehouse station constraint validator and discrete-event queue simulator in PowerShell for the SWYNEX Robotics & Automation Internship. Models 5 independent stations across 24 synthetic jobs with strict schema checking and automated edge-case validation.",
      highlights: [
        "Mapped 5 stations (Server Capacity = 1, Priority + FIFO discipline, Max Queue = 2, Max Wait = 10 min).",
        "All 24 jobs simulated with 0 constraint violations (max observed queue: 1, max wait: 9 min).",
        "Automated validation suite passed 3/3 cases: Normal input, Missing/empty input rejection, and Constraint violation detection.",
        "Preserves raw inputs untouched with reproducible CSV and log outputs.",
      ],
      repoUrl: "https://github.com/jaimukesh205-web/SWYNEX-Define-process-constraints",
      metrics: [
        { label: "Stations Modeled", value: "5 Stations" },
        { label: "Jobs Simulated", value: "24 / 24 PASS" },
        { label: "Validation Suite", value: "3 / 3 PASS" },
        { label: "Max Observed Wait", value: "9 min (Limit: 10)" },
      ],
    },
    {
      id: "warehouse-control-logic",
      number: "03",
      title: "WAREHOUSE SIMULATION — CONTROL LOGIC & STATE MACHINE",
      status: "Completed (SWYNEX Internship Task 2)",
      isOngoing: false,
      has3DViewer: false,
      description:
        "Designed a deterministic warehouse station state-machine controller and safe-stop validator in PowerShell for the SWYNEX Robotics & Automation Internship, building on Task 1's process constraints. Models 7 explicit states and 12 guarded transitions with immediate safe-stop latching across 5 stations.",
      highlights: [
        "Defined 7 states (INIT, IDLE, PROCESSING, QUEUED, COMPLETED, SAFE_STOP, SHUTDOWN) and 12 guarded transitions.",
        "Enforced safe-stop latching on missing/invalid inputs (no silent imputation), cycle-time overruns (>15 min), queue overflows (>2), wait-time breaches (>10 min), and shift-window overruns (>75 min).",
        "Simulated 24 practice jobs across 5 stations (82 state transitions, all stations reaching clean SHUTDOWN with 0 safe stops).",
        "Automated validation suite passed 4/4 cases (T01 Normal, T02 Missing input, T03 Constraint violation, T04 Shift-window overrun).",
      ],
      repoUrl: "https://github.com/jaimukesh205-web/SWYNEX-Design-control-logic",
      metrics: [
        { label: "State Machine", value: "7 States / 12 Rules" },
        { label: "Transitions Logged", value: "82 (0 Safe Stops)" },
        { label: "Validation Suite", value: "4 / 4 PASS" },
        { label: "Stations", value: "5 / 5 SHUTDOWN" },
      ],
    },
    {
      id: "robotic-arm-cad",
      number: "04",
      title: "ARTICULATED ROBOTIC ARM (FUSION 360)",
      status: "CAD Design",
      isOngoing: true,
      has3DViewer: false,
      hasArm3DViewer: true,
      description:
        "Designed an articulated robotic manipulator arm in Autodesk Fusion 360, focusing on multi-axis joint geometry, base-to-wrist link proportions, and a two-finger end-effector gripper concept.",
      highlights: [
        "3D parametric CAD assembly modeled in Autodesk Fusion 360.",
        "Multi-axis articulated structure: rotating base turret, shoulder, elbow, wrist, and gripper.",
        "Interactive 3D kinematic preview demonstrating pick-and-place and joint sweep motion.",
      ],
      disclaimer:
        "CAD design project — Fusion 360 source renders can be linked once the local .f3d archive is attached.",
      repoUrl: "https://github.com/jaimukesh205-web/Articulated-Robotic-Arm",
    },
  ],
  education: {
    institution: "Dhaanish Chennai College of Engineering",
    department: "Robotics and Automation Engineering",
    academicYear: "Second Year",
    semester: "Third Semester",
    cgpa: "9.35 / 10.0",
    expectedGraduation: "2029",
    school: "Sethupathi Higher Secondary School",
  },
  careerInterests: [
    {
      title: "Robotics Engineering",
      detail: "Designing multi-DOF mechanical linkages, actuator assemblies, and kinematic structures.",
    },
    {
      title: "Artificial Intelligence",
      detail: "Applying intelligent decision-making and reasoning models to real-world engineering challenges.",
    },
    {
      title: "Machine Learning",
      detail: "Building data-driven models for perception, pattern recognition, and adaptive behavior.",
    },
    {
      title: "Autonomous Systems",
      detail: "Integrating sensors, embedded controllers, and navigation logic for independent operation.",
    },
    {
      title: "Industrial Automation",
      detail: "Streamlining manufacturing and process workflows through reliable robotic automation.",
    },
    {
      title: "Computer Vision",
      detail: "Enabling machines to interpret visual environments for obstacle awareness and guidance.",
    },
  ],
  careerObjective:
    "My long-term ambition is to become a Robotics and AI Engineer, working on intelligent autonomous systems and advanced robotic technologies. I aim to gain practical industry experience, contribute to innovative projects, and continuously improve my engineering and programming abilities.",
  contact: {
    email: "jaimukesh205@gmail.com",
    location: "Tamil Nadu, India",
    availability: "Open to Work · Ready to Relocate",
    linkedinUrl: "https://www.linkedin.com/in/jai-mukesh-r-c-95b6752a9/",
    githubUrl: "https://github.com/jaimukesh205-web",
  },
  jarvisSuggestions: [
    { label: "01 :: Inspect Quadruped Robot Dog CAD", target: "#projects" },
    { label: "02 :: Review Technical Arsenal", target: "#skills" },
    { label: "03 :: View Education & Career Vision", target: "#education" },
    { label: "04 :: Open Contact Terminal", target: "#contact" },
  ],
};
