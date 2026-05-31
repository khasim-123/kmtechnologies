export interface Lesson {
  id: string; title: string; type: "video" | "quiz" | "reading" | "assignment";
  duration: string; description: string;
}
export interface Chapter { id: string; title: string; lessons: Lesson[]; }
export interface Course {
  id: string; title: string; tech: string; category: string; level: string; duration: string;
  instructor: string; rating: number; enrolled: number;
  color: string; bg: string; icon: string; description: string;
  chapters: Chapter[];
}

/* ─── helper ─── */
const mkL = (id: string, title: string, type: Lesson["type"], duration: string, description: string): Lesson =>
  ({ id, title, type, duration, description });

export const COURSES: Course[] = [
  /* ════════════════════════════════════
     FULL STACK DEVELOPMENT
  ════════════════════════════════════ */
  {
    id:"dotnet", title:".NET Full Stack Development", tech:".NET", category:"Full Stack",
    level:"Beginner to Job-ready", duration:"3 Months", instructor:"Khasim Meeravali",
    rating:4.9, enrolled:186, color:"#1A3C6E", bg:"#EFF6FF", icon:"⚡",
    description:"Master C#, ASP.NET Core 8, Entity Framework, SQL Server, React.js and Azure.",
    chapters:[
      { id:"c1", title:"C# Fundamentals", lessons:[
        mkL("l1","Introduction to C# and .NET","video","32 min","Variables, data types, control flow."),
        mkL("l2","OOP in C#","video","45 min","Classes, inheritance, polymorphism."),
        mkL("l3","LINQ and Collections","video","38 min","Lists, LINQ queries, lambdas."),
        mkL("l4","C# Quiz","quiz","15 min","10-question quiz on C# basics."),
      ]},
      { id:"c2", title:"ASP.NET Core 8 API", lessons:[
        mkL("l5","Building REST APIs","video","52 min","Controllers, routing, HTTP methods."),
        mkL("l6","Entity Framework Core","video","48 min","Code-first migrations, DbContext."),
        mkL("l7","JWT Authentication","video","40 min","Securing APIs with JWT Bearer tokens."),
        mkL("l8","API Best Practices","reading","20 min","Error handling, validation, Swagger."),
      ]},
      { id:"c3", title:"React.js Frontend", lessons:[
        mkL("l9","React Fundamentals","video","55 min","JSX, props, useState, useEffect."),
        mkL("l10","Calling APIs from React","video","42 min","Axios, fetch, error handling."),
        mkL("l11","Full Stack Integration","video","60 min","CORS, deployment, Azure hosting."),
        mkL("l12","Final Project","assignment","30 min","Build and submit a full-stack app."),
      ]},
    ],
  },
  {
    id:"python", title:"Python Full Stack Development", tech:"Python", category:"Full Stack",
    level:"Beginner to Job-ready", duration:"3 Months", instructor:"Khasim Meeravali",
    rating:4.8, enrolled:142, color:"#B45309", bg:"#FFF7ED", icon:"🐍",
    description:"Learn Python, Django REST Framework, PostgreSQL, React and cloud deployment.",
    chapters:[
      { id:"c1", title:"Python Basics", lessons:[
        mkL("l1","Python Syntax & Setup","video","28 min","Data types, operators, control flow."),
        mkL("l2","Functions & Modules","video","35 min","Functions, decorators, packages."),
        mkL("l3","OOP in Python","video","40 min","Classes, inheritance, magic methods."),
        mkL("l4","Python Quiz","quiz","15 min","Assessment on Python fundamentals."),
      ]},
      { id:"c2", title:"Django & REST API", lessons:[
        mkL("l5","Django Framework","video","50 min","MVT, models, views, URLs."),
        mkL("l6","Django REST Framework","video","45 min","Serializers, ViewSets, auth."),
        mkL("l7","PostgreSQL with Django","video","38 min","ORM queries, migrations."),
      ]},
      { id:"c3", title:"React + Deployment", lessons:[
        mkL("l8","React with Python Backend","video","48 min","Consuming Django API from React."),
        mkL("l9","Cloud Deployment","video","42 min","Deploy to Azure/Heroku."),
        mkL("l10","Final Project","assignment","25 min","Submit your full-stack Python project."),
      ]},
    ],
  },
  {
    id:"java", title:"Java Full Stack Development", tech:"Java", category:"Full Stack",
    level:"Beginner to Job-ready", duration:"3 Months", instructor:"Khasim Meeravali",
    rating:4.7, enrolled:98, color:"#166534", bg:"#F0FDF4", icon:"☕",
    description:"Master Core Java, Spring Boot, Hibernate, MySQL, Angular and microservices.",
    chapters:[
      { id:"c1", title:"Core Java", lessons:[
        mkL("l1","Java Fundamentals","video","36 min","JVM, types, operators, control flow."),
        mkL("l2","OOP Concepts","video","44 min","Classes, interfaces, polymorphism."),
        mkL("l3","Collections & Generics","video","40 min","List, Map, Set, Iterator."),
        mkL("l4","Java Quiz","quiz","15 min","Test your Core Java knowledge."),
      ]},
      { id:"c2", title:"Spring Boot", lessons:[
        mkL("l5","Spring Boot Basics","video","55 min","IoC, annotations, auto-config."),
        mkL("l6","REST API with Spring","video","48 min","Controllers, JPA, MySQL."),
        mkL("l7","Microservices Intro","video","52 min","Service discovery, API Gateway."),
      ]},
      { id:"c3", title:"Angular Frontend", lessons:[
        mkL("l8","Angular Fundamentals","video","58 min","Components, services, routing."),
        mkL("l9","Java + Angular Integration","video","45 min","HttpClient, CORS, JWT."),
        mkL("l10","Final Project","assignment","30 min","Submit your Spring + Angular project."),
      ]},
    ],
  },
  {
    id:"go", title:"Go (Golang) Programming", tech:"Go", category:"Full Stack",
    level:"Intermediate", duration:"2 Months", instructor:"Khasim Meeravali",
    rating:4.8, enrolled:64, color:"#6D28D9", bg:"#F5F3FF", icon:"🔵",
    description:"Learn Go from fundamentals to REST APIs, microservices and Docker deployments.",
    chapters:[
      { id:"c1", title:"Go Fundamentals", lessons:[
        mkL("l1","Go Syntax & Basics","video","35 min","Variables, types, packages."),
        mkL("l2","Structs & Interfaces","video","38 min","Go's OOP approach."),
        mkL("l3","Goroutines & Channels","video","45 min","Concurrency in Go."),
        mkL("l4","Go Quiz","quiz","15 min","Assessment on Go fundamentals."),
      ]},
      { id:"c2", title:"REST APIs & gRPC", lessons:[
        mkL("l5","Building REST APIs in Go","video","50 min","gin/chi, JSON, middleware."),
        mkL("l6","gRPC with Go","video","45 min","Protocol Buffers, gRPC."),
        mkL("l7","Docker & Deployment","video","40 min","Containerise Go apps."),
        mkL("l8","Final Project","assignment","25 min","Submit your Go REST API."),
      ]},
    ],
  },

  /* ════════════════════════════════════
     COMPUTER SCIENCE FUNDAMENTALS
  ════════════════════════════════════ */
  {
    id:"c-prog", title:"C Programming", tech:"C", category:"CSE",
    level:"Beginner", duration:"6 Weeks", instructor:"Khasim Meeravali",
    rating:4.7, enrolled:112, color:"#1A3C6E", bg:"#EFF6FF", icon:"💻",
    description:"Master the fundamentals of C programming — the foundation of system software.",
    chapters:[
      { id:"c1", title:"C Basics", lessons:[
        mkL("l1","Introduction to C","video","30 min","History, compilers, Hello World."),
        mkL("l2","Variables & Data Types","video","35 min","int, float, char, constants."),
        mkL("l3","Control Flow","video","40 min","if-else, switch, loops."),
        mkL("l4","C Basics Quiz","quiz","15 min","Quiz on basic syntax."),
      ]},
      { id:"c2", title:"Functions & Pointers", lessons:[
        mkL("l5","Functions","video","38 min","Declaration, recursion, scope."),
        mkL("l6","Arrays & Strings","video","42 min","1D/2D arrays, string functions."),
        mkL("l7","Pointers","video","48 min","Pointer arithmetic, dynamic memory."),
      ]},
      { id:"c3", title:"Advanced C", lessons:[
        mkL("l8","Structures & Unions","video","35 min","struct, typedef, union."),
        mkL("l9","File I/O","video","30 min","fopen, fread, fwrite, fclose."),
        mkL("l10","C Project","assignment","30 min","Build a student grade management program."),
      ]},
    ],
  },
  {
    id:"cpp-prog", title:"C++ with OOP", tech:"C++", category:"CSE",
    level:"Intermediate", duration:"6 Weeks", instructor:"Khasim Meeravali",
    rating:4.7, enrolled:88, color:"#0EA5E9", bg:"#F0F9FF", icon:"➕",
    description:"Learn C++ OOP, templates, STL and modern C++ for system and application development.",
    chapters:[
      { id:"c1", title:"C++ Basics", lessons:[
        mkL("l1","From C to C++","video","28 min","C++ additions over C."),
        mkL("l2","Classes & Objects","video","40 min","Constructors, destructors, members."),
        mkL("l3","Inheritance","video","38 min","Single, multiple, virtual."),
        mkL("l4","C++ Quiz","quiz","15 min","OOP concepts assessment."),
      ]},
      { id:"c2", title:"Advanced C++", lessons:[
        mkL("l5","Polymorphism & Virtual","video","42 min","Function overriding, vtable."),
        mkL("l6","Templates","video","35 min","Function templates, class templates."),
        mkL("l7","STL","video","50 min","vector, map, set, algorithms."),
        mkL("l8","C++ Project","assignment","30 min","Build a library management system."),
      ]},
    ],
  },
  {
    id:"ds-algo", title:"Data Structures & Algorithms", tech:"DSA", category:"CSE",
    level:"Intermediate", duration:"2 Months", instructor:"Khasim Meeravali",
    rating:4.9, enrolled:203, color:"#EF4444", bg:"#FEF2F2", icon:"📊",
    description:"Master arrays, linked lists, trees, graphs, sorting, searching and DP for placements.",
    chapters:[
      { id:"c1", title:"Linear Data Structures", lessons:[
        mkL("l1","Arrays & Strings","video","40 min","2D arrays, sliding window, prefix sums."),
        mkL("l2","Linked Lists","video","45 min","Singly, doubly, circular, reversal."),
        mkL("l3","Stacks & Queues","video","38 min","Implementations, monotonic stack."),
        mkL("l4","Linear DS Quiz","quiz","15 min","Practice problems."),
      ]},
      { id:"c2", title:"Non-Linear Structures", lessons:[
        mkL("l5","Binary Trees","video","50 min","Traversals, BST, height."),
        mkL("l6","Heaps & Priority Queue","video","40 min","Min/max heap, heap sort."),
        mkL("l7","Graphs","video","55 min","BFS, DFS, Dijkstra, topological sort."),
      ]},
      { id:"c3", title:"Algorithms", lessons:[
        mkL("l8","Sorting Algorithms","video","45 min","Merge, quick, heap sort."),
        mkL("l9","Dynamic Programming","video","60 min","Memoization, tabulation, LCS, knapsack."),
        mkL("l10","DSA Practice Assignment","assignment","30 min","Solve 10 LeetCode-style problems."),
      ]},
    ],
  },
  {
    id:"javascript", title:"JavaScript & Node.js", tech:"JavaScript", category:"CSE",
    level:"Beginner to Intermediate", duration:"2 Months", instructor:"Khasim Meeravali",
    rating:4.8, enrolled:156, color:"#B45309", bg:"#FFFBEB", icon:"🌐",
    description:"Learn modern JavaScript (ES6+), async programming, Node.js and Express backend.",
    chapters:[
      { id:"c1", title:"JavaScript Fundamentals", lessons:[
        mkL("l1","JS Basics","video","35 min","Variables, types, functions, scope."),
        mkL("l2","ES6+ Features","video","40 min","Arrow functions, destructuring, spread."),
        mkL("l3","Async JS","video","45 min","Promises, async/await, fetch."),
        mkL("l4","JS Quiz","quiz","15 min","ES6 assessment."),
      ]},
      { id:"c2", title:"Node.js & Express", lessons:[
        mkL("l5","Node.js Basics","video","38 min","Event loop, modules, fs, http."),
        mkL("l6","Express Framework","video","48 min","Routing, middleware, REST APIs."),
        mkL("l7","MongoDB with Node","video","42 min","Mongoose, CRUD operations."),
        mkL("l8","Node Project","assignment","30 min","Build a CRUD REST API with Express."),
      ]},
    ],
  },
  {
    id:"dbms", title:"DBMS & SQL", tech:"DBMS", category:"CSE",
    level:"Beginner", duration:"6 Weeks", instructor:"Khasim Meeravali",
    rating:4.7, enrolled:134, color:"#166534", bg:"#F0FDF4", icon:"🗄️",
    description:"Database design, normalization, SQL queries, transactions, indexing and stored procedures.",
    chapters:[
      { id:"c1", title:"Database Fundamentals", lessons:[
        mkL("l1","Introduction to DBMS","video","30 min","ER diagrams, relational model."),
        mkL("l2","Normalization","video","40 min","1NF, 2NF, 3NF, BCNF."),
        mkL("l3","SQL Basics","video","45 min","SELECT, INSERT, UPDATE, DELETE."),
        mkL("l4","DBMS Quiz","quiz","15 min","Normalization assessment."),
      ]},
      { id:"c2", title:"Advanced SQL", lessons:[
        mkL("l5","Joins & Subqueries","video","50 min","INNER, LEFT, RIGHT, FULL joins."),
        mkL("l6","Indexes & Performance","video","35 min","B-tree, clustered, query plans."),
        mkL("l7","Transactions & ACID","video","38 min","Commit, rollback, isolation levels."),
        mkL("l8","SQL Assignment","assignment","30 min","Design and query a hospital DB."),
      ]},
    ],
  },
  {
    id:"os", title:"Operating Systems", tech:"OS", category:"CSE",
    level:"Intermediate", duration:"6 Weeks", instructor:"Khasim Meeravali",
    rating:4.6, enrolled:78, color:"#1A3C6E", bg:"#EFF6FF", icon:"🖥️",
    description:"Process management, memory management, file systems, deadlocks and scheduling algorithms.",
    chapters:[
      { id:"c1", title:"Processes & Scheduling", lessons:[
        mkL("l1","Process & Thread","video","38 min","PCB, states, context switching."),
        mkL("l2","CPU Scheduling","video","42 min","FCFS, SJF, Round Robin, Priority."),
        mkL("l3","Deadlocks","video","35 min","Prevention, avoidance, Banker's algorithm."),
        mkL("l4","OS Quiz","quiz","15 min","Scheduling assessment."),
      ]},
      { id:"c2", title:"Memory & File Systems", lessons:[
        mkL("l5","Memory Management","video","45 min","Paging, segmentation, virtual memory."),
        mkL("l6","File Systems","video","35 min","FAT, ext4, inodes, directories."),
        mkL("l7","Synchronization","video","40 min","Mutex, semaphore, monitors, Peterson's."),
      ]},
    ],
  },
  {
    id:"networks", title:"Computer Networks", tech:"Networks", category:"CSE",
    level:"Intermediate", duration:"6 Weeks", instructor:"Khasim Meeravali",
    rating:4.6, enrolled:69, color:"#0EA5E9", bg:"#F0F9FF", icon:"📡",
    description:"TCP/IP, OSI model, routing, DNS, HTTP, subnetting and network security fundamentals.",
    chapters:[
      { id:"c1", title:"Network Fundamentals", lessons:[
        mkL("l1","OSI & TCP/IP Model","video","40 min","7 layers, encapsulation."),
        mkL("l2","IP Addressing & Subnetting","video","45 min","IPv4, IPv6, CIDR, NAT."),
        mkL("l3","DNS & DHCP","video","30 min","Name resolution, dynamic addressing."),
        mkL("l4","Networks Quiz","quiz","15 min","Layer protocol assessment."),
      ]},
      { id:"c2", title:"Protocols & Security", lessons:[
        mkL("l5","HTTP & HTTPS","video","38 min","REST, headers, TLS/SSL."),
        mkL("l6","Routing Protocols","video","42 min","RIP, OSPF, BGP."),
        mkL("l7","Network Security","video","35 min","Firewalls, VPN, attacks."),
      ]},
    ],
  },

  /* ════════════════════════════════════
     ECE
  ════════════════════════════════════ */
  {
    id:"digital-electronics", title:"Digital Electronics", tech:"Digital", category:"ECE",
    level:"Beginner", duration:"6 Weeks", instructor:"Khasim Meeravali",
    rating:4.6, enrolled:55, color:"#7C3AED", bg:"#F5F3FF", icon:"⚡",
    description:"Logic gates, Boolean algebra, combinational and sequential circuits, FSMs.",
    chapters:[
      { id:"c1", title:"Number Systems & Logic", lessons:[
        mkL("l1","Number Systems","video","32 min","Binary, octal, hex, BCD."),
        mkL("l2","Logic Gates","video","38 min","AND, OR, NOT, NAND, NOR, XOR."),
        mkL("l3","Boolean Algebra","video","40 min","Laws, De Morgan's, simplification."),
        mkL("l4","Digital Quiz","quiz","15 min","Logic gate assessment."),
      ]},
      { id:"c2", title:"Circuits & FSMs", lessons:[
        mkL("l5","Combinational Circuits","video","45 min","Adders, MUX, decoder, encoder."),
        mkL("l6","Flip-Flops & Latches","video","42 min","SR, D, JK, T flip-flops."),
        mkL("l7","Sequential Circuits","video","40 min","Counters, shift registers, FSMs."),
      ]},
    ],
  },
  {
    id:"microprocessors", title:"Microprocessors & Embedded", tech:"Embedded", category:"ECE",
    level:"Intermediate", duration:"2 Months", instructor:"Khasim Meeravali",
    rating:4.6, enrolled:42, color:"#B45309", bg:"#FFF7ED", icon:"🔧",
    description:"8085/8086 architecture, instruction sets, interrupts, peripheral interfacing and Arduino.",
    chapters:[
      { id:"c1", title:"8085 Microprocessor", lessons:[
        mkL("l1","8085 Architecture","video","40 min","Registers, ALU, buses, pins."),
        mkL("l2","Instruction Set","video","48 min","Data transfer, arithmetic, logical."),
        mkL("l3","Interrupts & I/O","video","38 min","Hardware/software interrupts, ports."),
        mkL("l4","µP Quiz","quiz","15 min","Architecture assessment."),
      ]},
      { id:"c2", title:"Embedded Systems", lessons:[
        mkL("l5","Arduino Programming","video","50 min","GPIO, PWM, Serial, I2C."),
        mkL("l6","Sensors & Actuators","video","38 min","Temperature, motor, LCD interfacing."),
        mkL("l7","Embedded Project","assignment","30 min","Build a smart home prototype."),
      ]},
    ],
  },
  {
    id:"vlsi", title:"VLSI Design", tech:"VLSI", category:"ECE",
    level:"Advanced", duration:"2 Months", instructor:"Khasim Meeravali",
    rating:4.5, enrolled:28, color:"#166534", bg:"#F0FDF4", icon:"🔬",
    description:"CMOS circuits, MOS transistors, logic synthesis, HDL (VHDL/Verilog) and FPGA.",
    chapters:[
      { id:"c1", title:"CMOS Fundamentals", lessons:[
        mkL("l1","MOS Transistors","video","42 min","NMOS, PMOS, threshold voltage."),
        mkL("l2","CMOS Logic Circuits","video","45 min","Inverter, NAND, NOR cells."),
        mkL("l3","VLSI Quiz","quiz","15 min","CMOS assessment."),
      ]},
      { id:"c2", title:"HDL & FPGA", lessons:[
        mkL("l4","Verilog Basics","video","50 min","Module, always, assign, testbench."),
        mkL("l5","Sequential Verilog","video","42 min","Flip-flops, FSM in Verilog."),
        mkL("l6","FPGA Implementation","video","38 min","Synthesis, place & route."),
        mkL("l7","HDL Project","assignment","30 min","Implement a 4-bit ALU in Verilog."),
      ]},
    ],
  },

  /* ════════════════════════════════════
     EEE
  ════════════════════════════════════ */
  {
    id:"power-systems", title:"Power Systems Engineering", tech:"Power", category:"EEE",
    level:"Intermediate", duration:"2 Months", instructor:"Khasim Meeravali",
    rating:4.5, enrolled:34, color:"#EF4444", bg:"#FEF2F2", icon:"⚡",
    description:"Generation, transmission, distribution, load flow analysis and protection systems.",
    chapters:[
      { id:"c1", title:"Power Generation & Transmission", lessons:[
        mkL("l1","Power Generation","video","40 min","Thermal, hydro, nuclear plants."),
        mkL("l2","Transmission Lines","video","42 min","ABCD parameters, Ferranti effect."),
        mkL("l3","Load Flow Analysis","video","45 min","Newton-Raphson, Gauss-Seidel."),
        mkL("l4","Power Quiz","quiz","15 min","Transmission assessment."),
      ]},
      { id:"c2", title:"Protection & Control", lessons:[
        mkL("l5","Protection Relays","video","38 min","Overcurrent, differential, distance."),
        mkL("l6","Circuit Breakers","video","32 min","SF6, vacuum, air breakers."),
        mkL("l7","Smart Grid","reading","20 min","AMI, SCADA, demand response."),
      ]},
    ],
  },
  {
    id:"control-systems", title:"Control Systems", tech:"Control", category:"EEE",
    level:"Intermediate", duration:"6 Weeks", instructor:"Khasim Meeravali",
    rating:4.5, enrolled:31, color:"#7C3AED", bg:"#F5F3FF", icon:"🎛️",
    description:"Transfer functions, stability analysis, root locus, Bode plots and PID controllers.",
    chapters:[
      { id:"c1", title:"System Modelling", lessons:[
        mkL("l1","Transfer Functions","video","38 min","Laplace transform, block diagrams."),
        mkL("l2","Signal Flow Graphs","video","32 min","Mason's gain formula."),
        mkL("l3","Time Domain Analysis","video","42 min","Step response, time constants."),
        mkL("l4","Control Quiz","quiz","15 min","Stability assessment."),
      ]},
      { id:"c2", title:"Stability & Controllers", lessons:[
        mkL("l5","Root Locus","video","45 min","Breakaway, departure angles."),
        mkL("l6","Bode Plot & Nyquist","video","42 min","Gain/phase margin, Nyquist criterion."),
        mkL("l7","PID Controllers","video","38 min","Proportional, integral, derivative tuning."),
        mkL("l8","Control Assignment","assignment","25 min","Design a PID controller for a DC motor."),
      ]},
    ],
  },

  /* ════════════════════════════════════
     MECHANICAL / CIVIL
  ════════════════════════════════════ */
  {
    id:"cad-cam", title:"CAD/CAM Design", tech:"CAD", category:"Mechanical",
    level:"Beginner", duration:"6 Weeks", instructor:"Khasim Meeravali",
    rating:4.5, enrolled:46, color:"#0EA5E9", bg:"#F0F9FF", icon:"✏️",
    description:"Engineering drawing, 2D drafting, 3D modelling, AutoCAD and CNC programming basics.",
    chapters:[
      { id:"c1", title:"Engineering Drawing", lessons:[
        mkL("l1","Drawing Standards","video","30 min","IS/ISO conventions, dimensioning."),
        mkL("l2","Projections","video","38 min","Orthographic, isometric, sectional views."),
        mkL("l3","AutoCAD Basics","video","45 min","Commands, layers, blocks."),
        mkL("l4","CAD Quiz","quiz","15 min","Drawing standards assessment."),
      ]},
      { id:"c2", title:"3D Modelling & CNC", lessons:[
        mkL("l5","3D Solid Modelling","video","50 min","SolidWorks/CATIA basics."),
        mkL("l6","CNC Basics","video","35 min","G-code, M-code, tool paths."),
        mkL("l7","CAD Project","assignment","30 min","Model and detail a mechanical component."),
      ]},
    ],
  },
  {
    id:"structural", title:"Structural Analysis", tech:"Structural", category:"Civil",
    level:"Intermediate", duration:"6 Weeks", instructor:"Khasim Meeravali",
    rating:4.5, enrolled:38, color:"#166534", bg:"#F0FDF4", icon:"🏗️",
    description:"Stress analysis, beams, trusses, frames, FEM and seismic analysis.",
    chapters:[
      { id:"c1", title:"Static Analysis", lessons:[
        mkL("l1","Stresses & Strains","video","38 min","Axial, shear, bending stress."),
        mkL("l2","Beams","video","45 min","SFD, BMD, deflections."),
        mkL("l3","Trusses","video","40 min","Method of joints, sections."),
        mkL("l4","Structural Quiz","quiz","15 min","Beam analysis assessment."),
      ]},
      { id:"c2", title:"Advanced Analysis", lessons:[
        mkL("l5","Slope-Deflection Method","video","42 min","Fixed-end moments, joint equations."),
        mkL("l6","Finite Element Basics","video","38 min","Element types, stiffness matrix."),
        mkL("l7","Seismic Analysis","reading","20 min","Response spectrum, base shear."),
      ]},
    ],
  },

  /* ════════════════════════════════════
     ADVANCED IT SKILLS
  ════════════════════════════════════ */
  {
    id:"devops", title:"DevOps & CI/CD", tech:"DevOps", category:"IT Skills",
    level:"Intermediate", duration:"6 Weeks", instructor:"Khasim Meeravali",
    rating:4.8, enrolled:119, color:"#1A3C6E", bg:"#EFF6FF", icon:"🚀",
    description:"Docker, Kubernetes, GitHub Actions, Azure DevOps, CI/CD pipelines and monitoring.",
    chapters:[
      { id:"c1", title:"Docker & Containers", lessons:[
        mkL("l1","Docker Fundamentals","video","40 min","Images, containers, Dockerfile."),
        mkL("l2","Docker Compose","video","35 min","Multi-container apps."),
        mkL("l3","Docker Quiz","quiz","15 min","Container concepts assessment."),
      ]},
      { id:"c2", title:"CI/CD Pipelines", lessons:[
        mkL("l4","GitHub Actions","video","48 min","Workflows, jobs, actions."),
        mkL("l5","Azure DevOps","video","45 min","Pipelines, repos, boards."),
        mkL("l6","Kubernetes Basics","video","50 min","Pods, deployments, services."),
        mkL("l7","DevOps Project","assignment","30 min","Deploy a containerised app with CI/CD."),
      ]},
    ],
  },
  {
    id:"data-science", title:"Data Science with Python", tech:"Data Science", category:"IT Skills",
    level:"Intermediate", duration:"2 Months", instructor:"Khasim Meeravali",
    rating:4.8, enrolled:134, color:"#059669", bg:"#F0FDF4", icon:"📊",
    description:"NumPy, Pandas, Matplotlib, Seaborn, statistical analysis and exploratory data analysis.",
    chapters:[
      { id:"c1", title:"Data Manipulation", lessons:[
        mkL("l1","NumPy Fundamentals","video","38 min","Arrays, broadcasting, ufuncs."),
        mkL("l2","Pandas for Data Analysis","video","50 min","DataFrames, groupby, merge."),
        mkL("l3","Data Cleaning","video","42 min","Missing values, outliers, encoding."),
        mkL("l4","Data Quiz","quiz","15 min","Pandas assessment."),
      ]},
      { id:"c2", title:"Visualisation & Stats", lessons:[
        mkL("l5","Matplotlib & Seaborn","video","45 min","Plots, heatmaps, pair plots."),
        mkL("l6","Statistical Analysis","video","40 min","Hypothesis testing, correlation."),
        mkL("l7","EDA Project","assignment","30 min","Perform full EDA on a real dataset."),
      ]},
    ],
  },
  {
    id:"machine-learning", title:"Machine Learning", tech:"ML", category:"IT Skills",
    level:"Intermediate", duration:"2 Months", instructor:"Khasim Meeravali",
    rating:4.8, enrolled:98, color:"#7C3AED", bg:"#F5F3FF", icon:"🤖",
    description:"Supervised, unsupervised learning, scikit-learn, feature engineering and model evaluation.",
    chapters:[
      { id:"c1", title:"Supervised Learning", lessons:[
        mkL("l1","Linear & Logistic Regression","video","45 min","Cost function, gradient descent."),
        mkL("l2","Decision Trees & Random Forest","video","48 min","Gini, entropy, ensemble."),
        mkL("l3","SVM & KNN","video","40 min","Kernel trick, K-nearest neighbours."),
        mkL("l4","ML Quiz","quiz","15 min","Supervised learning assessment."),
      ]},
      { id:"c2", title:"Unsupervised & Evaluation", lessons:[
        mkL("l5","K-Means & DBSCAN","video","38 min","Clustering algorithms."),
        mkL("l6","PCA & Dimensionality Reduction","video","40 min","SVD, feature selection."),
        mkL("l7","Model Evaluation","video","35 min","Accuracy, precision, AUC, cross-validation."),
        mkL("l8","ML Project","assignment","30 min","Build a predictive model on a real dataset."),
      ]},
    ],
  },
  {
    id:"cyber-security", title:"Cyber Security", tech:"Security", category:"IT Skills",
    level:"Intermediate", duration:"2 Months", instructor:"Khasim Meeravali",
    rating:4.7, enrolled:76, color:"#EF4444", bg:"#FEF2F2", icon:"🔒",
    description:"Network security, ethical hacking, OWASP Top 10, cryptography and penetration testing.",
    chapters:[
      { id:"c1", title:"Security Fundamentals", lessons:[
        mkL("l1","CIA Triad & Threats","video","35 min","Confidentiality, integrity, availability."),
        mkL("l2","Cryptography","video","48 min","Symmetric, asymmetric, hashing."),
        mkL("l3","OWASP Top 10","video","45 min","SQL injection, XSS, IDOR, CSRF."),
        mkL("l4","Security Quiz","quiz","15 min","Security concepts assessment."),
      ]},
      { id:"c2", title:"Ethical Hacking", lessons:[
        mkL("l5","Reconnaissance","video","38 min","OSINT, Nmap, passive recon."),
        mkL("l6","Exploitation Basics","video","42 min","Metasploit, buffer overflow basics."),
        mkL("l7","Defensive Security","video","35 min","Firewalls, IDS/IPS, SIEM."),
        mkL("l8","Security Lab","assignment","30 min","Pen test a vulnerable VM (DVWA)."),
      ]},
    ],
  },
];

/* ─── category groupings ─── */
export const COURSE_CATEGORIES = [
  "All", "Full Stack", "CSE", "ECE", "EEE", "Mechanical", "Civil", "IT Skills"
] as const;
