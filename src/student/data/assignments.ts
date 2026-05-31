export interface StaticAssignment {
  id: string; courseId: string; title: string; description: string;
  type: "project" | "practical" | "research"; points: number;
}

export const STATIC_ASSIGNMENTS: StaticAssignment[] = [
  { id:"a-dotnet-1", courseId:"dotnet",   title:"Employee Management API",      description:"Build a full CRUD REST API for employee management with .NET Core 8, EF Core and SQL Server. Include JWT auth and Swagger documentation.", type:"project",   points:100 },
  { id:"a-dotnet-2", courseId:"dotnet",   title:"React Dashboard Frontend",     description:"Create a React.js admin dashboard that consumes your .NET API. Include authentication, data tables and charts.",                           type:"project",   points:100 },
  { id:"a-python-1", courseId:"python",   title:"Django Blog Application",      description:"Build a blog platform with Django REST Framework. Support user registration, post CRUD, comments and categories.",                           type:"project",   points:100 },
  { id:"a-java-1",   courseId:"java",     title:"Spring Boot Microservices",    description:"Create two microservices (User + Product) that communicate via REST. Include service discovery with Eureka.",                              type:"project",   points:100 },
  { id:"a-go-1",     courseId:"go",       title:"Go REST API with JWT",         description:"Build a REST API in Go with authentication, rate limiting and PostgreSQL. Use gin or chi framework.",                                       type:"project",   points:100 },
  { id:"a-ds-1",     courseId:"ds-algo",  title:"Competitive Programming Set",  description:"Solve 10 medium-hard problems covering trees, graphs, DP and strings. Submit solutions on HackerRank or LeetCode.",                        type:"practical", points:80  },
  { id:"a-dbms-1",   courseId:"dbms",     title:"Hospital Database Design",     description:"Design a normalized hospital management DB (3NF), implement in SQL Server or PostgreSQL. Include stored procedures and triggers.",           type:"project",   points:80  },
  { id:"a-devops-1", courseId:"devops",   title:"CI/CD Pipeline Setup",         description:"Containerise any web app with Docker, set up a GitHub Actions pipeline and deploy to Azure App Service.",                                  type:"project",   points:100 },
  { id:"a-ml-1",     courseId:"machine-learning", title:"ML Predictive Model", description:"Choose a Kaggle dataset, perform EDA, train at least 3 models, evaluate with cross-validation and write a report.",                      type:"project",   points:100 },
  { id:"a-sec-1",    courseId:"cyber-security", title:"Penetration Test Report", description:"Perform a pen test on DVWA (local). Document all vulnerabilities found, exploits attempted and recommended fixes.",                     type:"research",  points:80  },
  { id:"a-vlsi-1",   courseId:"vlsi",     title:"4-bit ALU in Verilog",         description:"Design and simulate a 4-bit ALU in Verilog (ADD, SUB, AND, OR, XOR). Include a testbench with at least 20 test vectors.",                type:"practical", points:80  },
  { id:"a-ctrl-1",   courseId:"control-systems", title:"PID Controller Design", description:"Design a PID controller for a second-order system. Simulate in MATLAB/Simulink and show the response for different Kp, Ki, Kd values.", type:"practical", points:80  },
];
