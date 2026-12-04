const quizData = {
  "Web Development": [
    {
      "question": "What does HTML stand for?",
      "options": [
        "HyperText Markup Language",
        "HighText Machine Language",
        "Hyperlink Text Management Language",
        "Home Tool Markup Language"
      ],
      "answer": 0,
      "explanation": "HTML defines the structure of web pages."
    },
    {
      "question": "Which element creates the largest standard heading?",
      "options": [
        "<head>",
        "<h6>",
        "<h1>",
        "<header>"
      ],
      "answer": 2,
      "explanation": "The h1 element represents the highest-level heading."
    },
    {
      "question": "Which attribute specifies an image file path?",
      "options": [
        "href",
        "src",
        "alt",
        "link"
      ],
      "answer": 1,
      "explanation": "The src attribute provides the image resource URL."
    },
    {
      "question": "What does CSS control?",
      "options": [
        "Database storage",
        "Page presentation and layout",
        "Server routing",
        "Program compilation"
      ],
      "answer": 1,
      "explanation": "CSS styles the appearance and layout of HTML content."
    },
    {
      "question": "Which CSS selector targets a class named card?",
      "options": [
        "#card",
        ".card",
        "card",
        "*card"
      ],
      "answer": 1,
      "explanation": "A dot is used to select a class in CSS."
    },
    {
      "question": "Which CSS feature is commonly used for responsive breakpoints?",
      "options": [
        "@media",
        "@font-face",
        "@import",
        "@keyframes"
      ],
      "answer": 0,
      "explanation": "Media queries apply styles based on viewport or device conditions."
    },
    {
      "question": "Which keyword declares a block-scoped variable that can be reassigned?",
      "options": [
        "const",
        "varies",
        "let",
        "static"
      ],
      "answer": 2,
      "explanation": "let declares a block-scoped variable that can be reassigned."
    },
    {
      "question": "Which JavaScript method adds an item to the end of an array?",
      "options": [
        "shift()",
        "push()",
        "pop()",
        "slice()"
      ],
      "answer": 1,
      "explanation": "push() adds one or more elements to the end of an array."
    },
    {
      "question": "What does DOM stand for?",
      "options": [
        "Document Object Model",
        "Data Object Method",
        "Digital Ordinance Model",
        "Document Oriented Module"
      ],
      "answer": 0,
      "explanation": "The DOM represents a document as a tree of objects."
    },
    {
      "question": "Which method attaches an event handler to an element?",
      "options": [
        "querySelector()",
        "innerHTML()",
        "addEventListener()",
        "getElementById()"
      ],
      "answer": 2,
      "explanation": "addEventListener() registers a handler for an event."
    }
  ],
  "Java Programming": [
    {
      "question": "Which component executes Java bytecode?",
      "options": [
        "JDK",
        "JVM",
        "JRE compiler",
        "JAR"
      ],
      "answer": 1,
      "explanation": "The Java Virtual Machine executes bytecode."
    },
    {
      "question": "Which is a valid Java entry-point method?",
      "options": [
        "public void start()",
        "static main()",
        "public static void main(String[] args)",
        "private main(String args)"
      ],
      "answer": 2,
      "explanation": "The standard entry point is public static void main(String[] args)."
    },
    {
      "question": "Which type stores whole numbers such as 25?",
      "options": [
        "double",
        "boolean",
        "int",
        "char"
      ],
      "answer": 2,
      "explanation": "int is a primitive integer type."
    },
    {
      "question": "Which operator checks equality of primitive values?",
      "options": [
        "=",
        "==",
        "!=",
        "equals="
      ],
      "answer": 1,
      "explanation": "== compares primitive values for equality."
    },
    {
      "question": "Which loop checks its condition before each iteration?",
      "options": [
        "do-while",
        "while",
        "switch",
        "try"
      ],
      "answer": 1,
      "explanation": "A while loop checks its condition before executing the body."
    },
    {
      "question": "Which keyword exits a loop immediately?",
      "options": [
        "skip",
        "stop",
        "break",
        "return only"
      ],
      "answer": 2,
      "explanation": "break terminates the nearest loop or switch."
    },
    {
      "question": "What is a class in Java?",
      "options": [
        "A blueprint for objects",
        "A loop structure",
        "A package manager",
        "A primitive type"
      ],
      "answer": 0,
      "explanation": "A class defines fields and methods used by its objects."
    },
    {
      "question": "Which OOP concept allows a class to acquire properties of another class?",
      "options": [
        "Encapsulation",
        "Inheritance",
        "Compilation",
        "Casting"
      ],
      "answer": 1,
      "explanation": "Inheritance enables a class to derive from another class."
    },
    {
      "question": "Which keyword is used to create an object?",
      "options": [
        "class",
        "new",
        "this",
        "import"
      ],
      "answer": 1,
      "explanation": "The new operator creates an object."
    },
    {
      "question": "What is the purpose of a constructor?",
      "options": [
        "To destroy objects",
        "To initialize new objects",
        "To import packages",
        "To handle loops"
      ],
      "answer": 1,
      "explanation": "A constructor initializes an object when it is created."
    }
  ],
  "Data Analytics": [
    {
      "question": "What is data analytics primarily used for?",
      "options": [
        "Encrypting files",
        "Inspecting data to find insights",
        "Designing circuits",
        "Compiling code"
      ],
      "answer": 1,
      "explanation": "Data analytics examines data to identify patterns and insights."
    },
    {
      "question": "Which Python library is commonly used for tabular data?",
      "options": [
        "Pandas",
        "Flask",
        "Turtle",
        "Pygame"
      ],
      "answer": 0,
      "explanation": "Pandas provides Series and DataFrame structures for data analysis."
    },
    {
      "question": "What does a DataFrame represent in Pandas?",
      "options": [
        "A 2D labelled data structure",
        "A web server",
        "A single number",
        "A CSS layout"
      ],
      "answer": 0,
      "explanation": "A DataFrame is a two-dimensional labelled data structure."
    },
    {
      "question": "Which method displays the first rows of a DataFrame?",
      "options": [
        "tail()",
        "head()",
        "shape()",
        "info()"
      ],
      "answer": 1,
      "explanation": "head() returns the first rows by default."
    },
    {
      "question": "Which method provides summary statistics for numeric columns?",
      "options": [
        "describe()",
        "rename()",
        "drop()",
        "sort_index()"
      ],
      "answer": 0,
      "explanation": "describe() computes descriptive statistics such as mean and quartiles."
    },
    {
      "question": "Which method detects missing values?",
      "options": [
        "isnull()",
        "append()",
        "merge()",
        "plot()"
      ],
      "answer": 0,
      "explanation": "isnull() identifies missing values."
    },
    {
      "question": "Which method removes duplicate rows?",
      "options": [
        "dropna()",
        "drop_duplicates()",
        "fillna()",
        "reset_index()"
      ],
      "answer": 1,
      "explanation": "drop_duplicates() removes duplicate records."
    },
    {
      "question": "Which chart is useful for comparing categories?",
      "options": [
        "Bar chart",
        "Line chart only",
        "Scatter map",
        "Network graph"
      ],
      "answer": 0,
      "explanation": "Bar charts compare values across categories."
    },
    {
      "question": "Which library is commonly used to create plots in Python?",
      "options": [
        "Matplotlib",
        "Requests",
        "BeautifulSoup",
        "Django"
      ],
      "answer": 0,
      "explanation": "Matplotlib is a plotting and visualization library."
    },
    {
      "question": "What is exploratory data analysis (EDA)?",
      "options": [
        "Deleting all records",
        "Summarizing and exploring a dataset",
        "Deploying a website",
        "Training only neural networks"
      ],
      "answer": 1,
      "explanation": "EDA uses summaries and visualizations to understand data."
    }
  ],
  "React Development": [
    {
      "question": "React is primarily a:",
      "options": [
        "Database",
        "JavaScript UI library",
        "Programming language",
        "Web server"
      ],
      "answer": 1,
      "explanation": "React is a JavaScript library for building user interfaces."
    },
    {
      "question": "What is JSX?",
      "options": [
        "A database query",
        "HTML-like syntax used in JavaScript",
        "A CSS framework",
        "A browser"
      ],
      "answer": 1,
      "explanation": "JSX lets developers describe UI using HTML-like syntax in JavaScript."
    },
    {
      "question": "What is a React component?",
      "options": [
        "A reusable UI building block",
        "A database table",
        "A browser extension",
        "A CSS property"
      ],
      "answer": 0,
      "explanation": "Components are reusable parts of a React interface."
    },
    {
      "question": "Props are used to:",
      "options": [
        "Pass data to components",
        "Store SQL records",
        "Style only buttons",
        "Install packages"
      ],
      "answer": 0,
      "explanation": "Props pass information from a parent component to a child."
    },
    {
      "question": "Which hook manages local component state?",
      "options": [
        "useEffect",
        "useState",
        "useRoute",
        "useFetch"
      ],
      "answer": 1,
      "explanation": "useState adds state to a functional component."
    },
    {
      "question": "What happens when state changes?",
      "options": [
        "React can re-render the component",
        "The browser closes",
        "The database resets",
        "The component is deleted"
      ],
      "answer": 0,
      "explanation": "React schedules an update and re-renders affected UI."
    },
    {
      "question": "Which event prop handles a button click?",
      "options": [
        "onclick",
        "onClick",
        "clickEvent",
        "onPressHTML"
      ],
      "answer": 1,
      "explanation": "React uses camelCase event props such as onClick."
    },
    {
      "question": "What is useEffect commonly used for?",
      "options": [
        "Synchronizing with external systems",
        "Declaring CSS classes",
        "Creating HTML tags",
        "Replacing props"
      ],
      "answer": 0,
      "explanation": "useEffect handles effects such as subscriptions or document title updates."
    },
    {
      "question": "What is a controlled input?",
      "options": [
        "An input whose value is managed by React state",
        "An input with no value",
        "An input that cannot change",
        "A database field"
      ],
      "answer": 0,
      "explanation": "A controlled input receives its value from state and updates through events."
    },
    {
      "question": "Why should list items have a key prop?",
      "options": [
        "To help React identify items between renders",
        "To encrypt the list",
        "To sort the list automatically",
        "To hide duplicate text"
      ],
      "answer": 0,
      "explanation": "Keys help React track list item identity during updates."
    }
  ],
  "Python Programming": [
    {
      "question": "Python is generally described as:",
      "options": [
        "A low-level assembly language",
        "A high-level interpreted language",
        "A database",
        "A markup language"
      ],
      "answer": 1,
      "explanation": "Python is a high-level interpreted programming language."
    },
    {
      "question": "Which symbol starts a single-line comment in Python?",
      "options": [
        "//",
        "#",
        "<!--",
        ";"
      ],
      "answer": 1,
      "explanation": "The hash symbol begins a Python comment."
    },
    {
      "question": "Which data type stores True or False?",
      "options": [
        "str",
        "float",
        "bool",
        "list"
      ],
      "answer": 2,
      "explanation": "bool represents Boolean values True and False."
    },
    {
      "question": "Which keyword defines a function?",
      "options": [
        "function",
        "define",
        "def",
        "fun"
      ],
      "answer": 2,
      "explanation": "Python functions are defined with def."
    },
    {
      "question": "Which collection is ordered and mutable?",
      "options": [
        "tuple",
        "list",
        "str",
        "frozenset"
      ],
      "answer": 1,
      "explanation": "Lists are ordered and can be modified."
    },
    {
      "question": "How do you access the first item in list items?",
      "options": [
        "items[1]",
        "items[0]",
        "items.first",
        "items(-1)"
      ],
      "answer": 1,
      "explanation": "Python sequence indexing starts at zero."
    },
    {
      "question": "Which loop iterates over a sequence?",
      "options": [
        "for",
        "switch",
        "case",
        "repeat-until"
      ],
      "answer": 0,
      "explanation": "A for loop iterates over items in an iterable."
    },
    {
      "question": "Which mode opens a file for writing and truncates existing content?",
      "options": [
        "r",
        "a",
        "w",
        "x only"
      ],
      "answer": 2,
      "explanation": "The w mode opens a file for writing and replaces existing content."
    },
    {
      "question": "What does import math do?",
      "options": [
        "Deletes the math module",
        "Makes the math module available",
        "Creates a variable named math only",
        "Runs a web server"
      ],
      "answer": 1,
      "explanation": "import makes a module available in the current program."
    },
    {
      "question": "What does len(values) return?",
      "options": [
        "The last value",
        "The number of items",
        "The data type",
        "The average"
      ],
      "answer": 1,
      "explanation": "len() returns the number of items in a collection."
    }
  ],
  "Database Management": [
    {
      "question": "What does DBMS stand for?",
      "options": [
        "Data Backup Management Service",
        "Database Management System",
        "Digital Base Machine Software",
        "Database Memory Structure"
      ],
      "answer": 1,
      "explanation": "A DBMS is software for creating and managing databases."
    },
    {
      "question": "Which language is commonly used to query relational databases?",
      "options": [
        "HTML",
        "SQL",
        "CSS",
        "XML"
      ],
      "answer": 1,
      "explanation": "SQL is used to define, manipulate and query relational data."
    },
    {
      "question": "Which SQL command retrieves records?",
      "options": [
        "SELECT",
        "UPDATE",
        "DROP",
        "ALTER"
      ],
      "answer": 0,
      "explanation": "SELECT retrieves data from one or more tables."
    },
    {
      "question": "Which constraint uniquely identifies each row?",
      "options": [
        "DEFAULT",
        "CHECK",
        "PRIMARY KEY",
        "NOT NULL only"
      ],
      "answer": 2,
      "explanation": "A primary key uniquely identifies each row in a table."
    },
    {
      "question": "What does a foreign key do?",
      "options": [
        "Encrypts a column",
        "Links records between tables",
        "Sorts query output",
        "Deletes duplicate rows"
      ],
      "answer": 1,
      "explanation": "A foreign key references a key in another or the same table."
    },
    {
      "question": "Which clause filters rows before grouping?",
      "options": [
        "ORDER BY",
        "WHERE",
        "HAVING",
        "DISTINCT"
      ],
      "answer": 1,
      "explanation": "WHERE filters individual rows before grouping."
    },
    {
      "question": "Which JOIN returns only matching rows from both tables?",
      "options": [
        "LEFT JOIN",
        "RIGHT JOIN",
        "INNER JOIN",
        "CROSS JOIN"
      ],
      "answer": 2,
      "explanation": "INNER JOIN returns rows where the join condition matches."
    },
    {
      "question": "What is the main goal of normalization?",
      "options": [
        "Increase duplicate data",
        "Reduce redundancy and improve consistency",
        "Remove all keys",
        "Make queries impossible"
      ],
      "answer": 1,
      "explanation": "Normalization organizes tables to reduce redundancy and anomalies."
    },
    {
      "question": "What does ACID stand for in transaction processing?",
      "options": [
        "Atomicity, Consistency, Isolation, Durability",
        "Accuracy, Control, Index, Data",
        "Access, Commit, Insert, Delete",
        "Atomicity, Cache, Integrity, Distribution"
      ],
      "answer": 0,
      "explanation": "ACID describes four key properties of reliable transactions."
    },
    {
      "question": "Which command permanently saves a transaction?",
      "options": [
        "ROLLBACK",
        "COMMIT",
        "UNDO",
        "SAVEPOINT only"
      ],
      "answer": 1,
      "explanation": "COMMIT makes the transaction's changes permanent."
    }
  ]
}

export default quizData
