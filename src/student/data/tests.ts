export interface Question {
  id: string; text: string; options: string[];
  correct: number; explanation: string;
}
export interface MockTest {
  id: string; title: string; subject: string;
  duration: number; icon: string; color: string;
  questions: Question[];
}

export const TESTS: MockTest[] = [
  {
    id: "aptitude", title: "Quantitative Aptitude", subject: "Aptitude",
    duration: 20, icon: "🧮", color: "#1A3C6E",
    questions: [
      { id: "q1", text: "A train 150m long passes a pole in 15 seconds. What is its speed in km/h?", options: ["30","36","40","45"], correct: 1, explanation: "Speed = 150/15 = 10 m/s = 10 × 18/5 = 36 km/h" },
      { id: "q2", text: "If 12 workers can complete a job in 8 days, how many days will 16 workers take?", options: ["4","6","8","10"], correct: 1, explanation: "12×8 = 16×d → d = 96/16 = 6 days" },
      { id: "q3", text: "What is 15% of 240?", options: ["32","36","38","40"], correct: 1, explanation: "15/100 × 240 = 36" },
      { id: "q4", text: "The ratio of boys to girls in a class is 3:2. If there are 30 boys, how many girls are there?", options: ["15","18","20","25"], correct: 2, explanation: "3:2 = 30:x → x = 20" },
      { id: "q5", text: "Find the simple interest on ₹5000 at 8% per annum for 3 years.", options: ["₹1000","₹1200","₹1400","₹1600"], correct: 1, explanation: "SI = (5000 × 8 × 3) / 100 = ₹1200" },
      { id: "q6", text: "If a number is 20% more than another, the other is what % less?", options: ["16.67%","20%","25%","18%"], correct: 0, explanation: "If A = 1.2B, then B is 20/120 = 16.67% less than A" },
      { id: "q7", text: "A car travels 60 km in 1 hour. How far will it travel in 2.5 hours at the same speed?", options: ["120 km","140 km","150 km","160 km"], correct: 2, explanation: "60 × 2.5 = 150 km" },
      { id: "q8", text: "Two pipes fill a tank in 12 and 18 hours respectively. Together, how long will they take?", options: ["6","7.2","8","9"], correct: 1, explanation: "1/12 + 1/18 = 5/36 → 36/5 = 7.2 hours" },
      { id: "q9", text: "What is the HCF of 36, 48, and 60?", options: ["6","8","12","24"], correct: 2, explanation: "HCF(36,48)=12, HCF(12,60)=12" },
      { id: "q10", text: "A shopkeeper sells at 20% profit. If CP is ₹500, what is SP?", options: ["₹550","₹580","₹600","₹620"], correct: 2, explanation: "SP = 500 × 1.20 = ₹600" },
    ],
  },
  {
    id: "dotnet-test", title: ".NET & C# Assessment", subject: ".NET",
    duration: 25, icon: "⚡", color: "#7C3AED",
    questions: [
      { id: "q1", text: "Which keyword is used to prevent a class from being inherited in C#?", options: ["sealed","static","abstract","private"], correct: 0, explanation: "'sealed' prevents a class from being used as a base class." },
      { id: "q2", text: "What is the default access modifier for class members in C#?", options: ["public","private","protected","internal"], correct: 1, explanation: "Class members are private by default in C#." },
      { id: "q3", text: "What does 'var' keyword do in C#?", options: ["Declares a variant type","Enables type inference","Declares a nullable type","Creates a variable reference"], correct: 1, explanation: "'var' enables implicit type inference — the compiler determines the type." },
      { id: "q4", text: "Which HTTP method is typically used to update a resource partially?", options: ["PUT","POST","PATCH","DELETE"], correct: 2, explanation: "PATCH is used for partial updates. PUT replaces the entire resource." },
      { id: "q5", text: "What does IEnumerable<T> represent in C#?", options: ["A list that allows indexing","A read-only sequence of elements","A dictionary","A concurrent collection"], correct: 1, explanation: "IEnumerable<T> represents a forward-only, read-only sequence." },
      { id: "q6", text: "In ASP.NET Core, what is middleware?", options: ["A database layer","Software that handles HTTP requests in a pipeline","A frontend framework","An ORM tool"], correct: 1, explanation: "Middleware are components that form the HTTP request/response pipeline." },
      { id: "q7", text: "What is Entity Framework Core used for?", options: ["Frontend rendering","Unit testing","Object-relational mapping","Caching"], correct: 2, explanation: "EF Core is an ORM that maps .NET objects to database tables." },
      { id: "q8", text: "What is a JWT token structure?", options: ["Header.Payload","Header.Payload.Signature","Username.Password.Salt","Public.Private.Shared"], correct: 1, explanation: "JWT = Base64(Header) + '.' + Base64(Payload) + '.' + Signature" },
      { id: "q9", text: "What is dependency injection in .NET?", options: ["A hacking technique","Injecting database credentials","Providing dependencies to a class externally","A type of unit test"], correct: 2, explanation: "DI provides object dependencies from outside the class, promoting loose coupling." },
      { id: "q10", text: "Which status code indicates 'Not Found' in HTTP?", options: ["200","400","401","404"], correct: 3, explanation: "HTTP 404 means the requested resource was not found." },
    ],
  },
  {
    id: "python-test", title: "Python Programming Test", subject: "Python",
    duration: 20, icon: "🐍", color: "#059669",
    questions: [
      { id: "q1", text: "What is the output of: print(type([]))?", options: ["<class 'tuple'>","<class 'list'>","<class 'array'>","<class 'set'>"], correct: 1, explanation: "[] creates a list, so type([]) is <class 'list'>." },
      { id: "q2", text: "Which method adds an element to the end of a list?", options: ["add()","insert()","append()","extend()"], correct: 2, explanation: "list.append(x) adds x to the end of the list." },
      { id: "q3", text: "What does 'self' refer to in a Python class method?", options: ["The class itself","A static reference","The current instance","The parent class"], correct: 2, explanation: "'self' refers to the current instance of the class." },
      { id: "q4", text: "What is a Python decorator?", options: ["A CSS-like styling tool","A function that modifies another function","A type of loop","A data structure"], correct: 1, explanation: "A decorator is a function that wraps another function to extend its behavior." },
      { id: "q5", text: "What is the difference between a list and a tuple?", options: ["No difference","Tuples are mutable, lists are not","Lists are mutable, tuples are not","Tuples support indexing, lists don't"], correct: 2, explanation: "Lists are mutable (can be changed); tuples are immutable." },
      { id: "q6", text: "Which keyword is used for exception handling in Python?", options: ["catch","handle","except","error"], correct: 2, explanation: "Python uses 'except' (not 'catch') in try-except blocks." },
      { id: "q7", text: "What is a lambda function?", options: ["A class method","An anonymous single-expression function","A recursive function","A module function"], correct: 1, explanation: "Lambda creates anonymous functions: lambda x: x*2" },
      { id: "q8", text: "What does dict.get(key, default) do?", options: ["Raises KeyError if not found","Returns None always","Returns default if key not found","Deletes the key"], correct: 2, explanation: "dict.get(key, default) safely returns the default if the key doesn't exist." },
      { id: "q9", text: "Which library is used for data manipulation in Python?", options: ["NumPy","Matplotlib","Pandas","Scikit-learn"], correct: 2, explanation: "Pandas is the primary library for data manipulation and analysis." },
      { id: "q10", text: "What is a generator in Python?", options: ["A random number tool","A function using yield that returns an iterator","A type of class","A list comprehension variant"], correct: 1, explanation: "A generator uses 'yield' to produce values lazily one at a time." },
    ],
  },
  {
    id: "reasoning", title: "Logical Reasoning", subject: "Reasoning",
    duration: 15, icon: "🧠", color: "#B45309",
    questions: [
      { id: "q1", text: "If A > B, B > C, and C > D, which is the largest?", options: ["B","C","A","D"], correct: 2, explanation: "A > B > C > D, so A is the largest." },
      { id: "q2", text: "Complete the series: 2, 6, 12, 20, 30, ?", options: ["40","42","44","46"], correct: 1, explanation: "Differences are 4,6,8,10,12 → next = 30+12 = 42" },
      { id: "q3", text: "If CAT = 3+1+20 = 24, what is DOG?", options: ["24","26","28","30"], correct: 1, explanation: "D=4, O=15, G=7 → 4+15+7 = 26" },
      { id: "q4", text: "All dogs are animals. All animals have blood. Therefore:", options: ["All animals are dogs","Some dogs may not have blood","All dogs have blood","None of the above"], correct: 2, explanation: "By transitivity: dogs → animals → have blood, so all dogs have blood." },
      { id: "q5", text: "Which number is missing: 1, 4, 9, 16, ?, 36", options: ["20","25","24","23"], correct: 1, explanation: "These are perfect squares: 1²,2²,3²,4²,5²=25,6²=36" },
    ],
  },
];
