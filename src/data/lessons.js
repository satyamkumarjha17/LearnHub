
const lessons = {
  // ==================================================
  // 1. WEB DEVELOPMENT
  // ==================================================

  'Web Development': [
    {
      title: 'HTML Fundamentals',
      objective: 'Understand HTML structure, elements and semantic tags.',
      topics: [
        {
          heading: 'Introduction to HTML',
          content: 'HTML stands for HyperText Markup Language. It defines the structure and content of web pages.'
        },
        {
          heading: 'HTML Elements',
          content: 'HTML elements include headings, paragraphs, links, images, lists, tables and forms.'
        },
        {
          heading: 'Semantic HTML',
          content: 'Semantic elements describe the purpose of content. Examples include header, nav, main, section and footer.'
        }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My First Website</title>
</head>
<body>
    <header>
        <h1>Welcome to My Website</h1>
    </header>

    <main>
        <h2>About Me</h2>
        <p>My name is Satyam.</p>
        <a href="https://example.com">Visit Website</a>
    </main>

    <footer>
        <p>Copyright 2026</p>
    </footer>
</body>
</html>`,
      task: 'Create an HTML page containing a heading, paragraph, image, hyperlink and contact section.'
    },
    {
      title: 'CSS and Responsive Design',
      objective: 'Learn to style web pages and create responsive layouts.',
      topics: [
        {
          heading: 'Introduction to CSS',
          content: 'CSS stands for Cascading Style Sheets. It controls the appearance, layout, colors and spacing of HTML elements.'
        },
        {
          heading: 'CSS Selectors',
          content: 'Selectors target HTML elements for styling. Common selectors include element, class and ID selectors.'
        },
        {
          heading: 'Responsive Design',
          content: 'Responsive design makes websites adapt to different screen sizes using flexible layouts and media queries.'
        }
      ],
      example: `body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 20px;
}

.card {
    background: #f1f5f9;
    padding: 20px;
    border-radius: 10px;
    max-width: 500px;
}

@media (max-width: 600px) {
    .card {
        padding: 12px;
    }
}`,
      task: 'Create a responsive profile card using HTML and CSS that works on desktop and mobile screens.'
    },
    {
      title: 'JavaScript Fundamentals',
      objective: 'Understand JavaScript variables, functions, conditions and arrays.',
      topics: [
        {
          heading: 'Introduction to JavaScript',
          content: 'JavaScript is a programming language used to add interactivity and dynamic behavior to web pages.'
        },
        {
          heading: 'Variables and Data Types',
          content: 'JavaScript uses let and const to declare variables. Common data types include string, number, boolean and object.'
        },
        {
          heading: 'Functions and Arrays',
          content: 'Functions are reusable blocks of code. Arrays store multiple values in a single variable.'
        }
      ],
      example: `const name = "Satyam";
let age = 23;

function greet(user) {
    return "Hello " + user;
}

console.log(greet(name));

const subjects = ["HTML", "CSS", "JavaScript"];

subjects.forEach(function(subject) {
    console.log(subject);
});`,
      task: 'Create a JavaScript program that stores five subject names in an array and displays each subject using a loop.'
    },
    {
      title: 'DOM Manipulation',
      objective: 'Learn how JavaScript interacts with HTML elements.',
      topics: [
        {
          heading: 'What is the DOM?',
          content: 'DOM stands for Document Object Model. It represents an HTML document as a tree of objects that JavaScript can access and modify.'
        },
        {
          heading: 'Selecting Elements',
          content: 'Methods such as getElementById() and querySelector() allow JavaScript to select HTML elements.'
        },
        {
          heading: 'Event Handling',
          content: 'Events represent user actions such as clicks, keyboard input and form submissions. Event listeners respond to these actions.'
        }
      ],
      example: `<!DOCTYPE html>
<html>
<body>
    <h2 id="heading">Welcome</h2>

    <button id="changeButton">
        Change Text
    </button>

    <script>
        const heading =
            document.getElementById("heading");

        const button =
            document.getElementById("changeButton");

        button.addEventListener("click", function() {
            heading.textContent = "Hello Satyam!";
        });
    </script>
</body>
</html>`,
      task: 'Create a button that changes the text and background color of a webpage when clicked.'
    },
    {
      title: 'Build a Personal Portfolio',
      objective: 'Apply HTML, CSS and JavaScript to build a personal portfolio website.',
      topics: [
        {
          heading: 'Project Structure',
          content: 'Organize the project into separate HTML, CSS and JavaScript files.'
        },
        {
          heading: 'Portfolio Sections',
          content: 'Create sections such as Home, About Me, Skills, Projects and Contact.'
        },
        {
          heading: 'Interactivity and Testing',
          content: 'Use JavaScript to add interactive features. Test navigation, responsive layouts and form behavior.'
        }
      ],
      example: `const button =
    document.querySelector("#themeButton");

button.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});

/* CSS:

.dark-mode {
    background: #172033;
    color: white;
}

*/`,
      task: 'Build a responsive personal portfolio with About, Skills, Projects and Contact sections.'
    }
  ],

  // ==================================================
  // 2. JAVA PROGRAMMING
  // ==================================================

  'Java Programming': [
    {
      title: 'Introduction to Java and Variables',
      objective: 'Understand Java, its features, syntax and data types.',
      topics: [
        {
          heading: 'What is Java?',
          content: 'Java is an object-oriented programming language. Java programs are compiled into bytecode that runs on the Java Virtual Machine.'
        },
        {
          heading: 'Java Program Structure',
          content: 'A Java application commonly contains a class and a main() method, which acts as the program entry point.'
        },
        {
          heading: 'Variables and Data Types',
          content: 'Java is statically typed. Common primitive types include int, double, char and boolean.'
        }
      ],
      example: `public class Main {
    public static void main(String[] args) {
        String name = "Satyam";
        int age = 23;
        double height = 5.8;
        boolean student = true;

        System.out.println(name);
        System.out.println(age);
        System.out.println(height);
        System.out.println(student);
    }
}`,
      task: 'Create a Java program that stores your name, age, branch and college in variables and displays them.'
    },
    {
      title: 'Conditions and Loops in Java',
      objective: 'Learn conditional statements and looping structures.',
      topics: [
        {
          heading: 'Conditional Statements',
          content: 'Java provides if, else if and else statements to execute code based on conditions.'
        },
        {
          heading: 'For Loop',
          content: 'A for loop repeats a block of code for a specified number of iterations.'
        },
        {
          heading: 'While and Do-While',
          content: 'A while loop checks its condition before execution. A do-while loop executes at least once before checking the condition.'
        }
      ],
      example: `public class Main {
    public static void main(String[] args) {
        int marks = 75;

        if (marks >= 40) {
            System.out.println("Pass");
        } else {
            System.out.println("Fail");
        }

        for (int i = 1; i <= 5; i++) {
            System.out.println(i);
        }

        int count = 1;

        while (count <= 3) {
            System.out.println(count);
            count++;
        }
    }
}`,
      task: 'Write a Java program that prints all even numbers between 1 and 50.'
    },
    {
      title: 'Methods and Arrays',
      objective: 'Write reusable methods and use arrays to store and process related values.',
      topics: [
        {
          heading: 'Defining Methods',
          content: 'Methods group reusable instructions. A method can receive parameters, return a value, and be called from main or another method.'
        },
        {
          heading: 'Creating Arrays',
          content: 'An array stores a fixed number of values of one type. Use its indexes to read and update values, and its length property to iterate safely.'
        },
        {
          heading: 'Using Methods with Arrays',
          content: 'Pass an array to a method when a calculation should be reusable. Returning a result keeps the calculation separate from display code.'
        }
      ],
      example: `class Student {
    static double average(int[] marks) {
        int total = 0;
        for (int mark : marks) {
            total += mark;
        }
        return (double) total / marks.length;
    }

    public static void main(String[] args) {
        int[] marks = {80, 75, 90};
        System.out.println("Average: " + average(marks));
    }
}`,
      task: 'Write a method that accepts an array of five marks and returns the average. Call it from main and display the result.'
    },
    {
      title: 'Object-Oriented Programming',
      objective: 'Understand classes, objects, constructors and inheritance.',
      topics: [
        {
          heading: 'Classes and Objects',
          content: 'A class is a blueprint for creating objects. Objects are instances of classes and contain data and behavior.'
        },
        {
          heading: 'Constructors',
          content: 'A constructor initializes an object. It has the same name as its class and does not have a return type.'
        },
        {
          heading: 'Inheritance',
          content: 'Inheritance allows one class to acquire accessible fields and methods from another class using extends.'
        }
      ],
      example: `class Student {
    String name;

    Student(String name) {
        this.name = name;
    }

    void display() {
        System.out.println("Name: " + name);
    }
}

class Main {
    public static void main(String[] args) {
        Student student = new Student("Asha");
        student.display();
    }
}`,
      task: 'Create an Employee class with a constructor, employee ID and a method that displays the employee details.'
    },
    {
      title: 'Build a Student Management Program',
      objective: 'Apply methods, arrays and object-oriented concepts in a small student management program.',
      topics: [
        {
          heading: 'Project Design',
          content: 'Model a student with an ID, name and marks. Decide how the program will add students, list them and find a student by ID.'
        },
        {
          heading: 'Implementation',
          content: 'Create a Student class and keep student records in an ArrayList. Use methods to add, display and search the records.'
        },
        {
          heading: 'Testing',
          content: 'Test several students, a repeated ID, an empty list and a search for an ID that does not exist.'
        }
      ],
      example: `import java.util.ArrayList;

class Student {
    String id;
    String name;
    int marks;

    Student(String id, String name, int marks) {
        this.id = id;
        this.name = name;
        this.marks = marks;
    }
}

public class Main {
    public static void main(String[] args) {
        ArrayList<Student> students = new ArrayList<>();
        students.add(new Student("S101", "Asha", 88));
        students.add(new Student("S102", "Ravi", 76));

        for (Student student : students) {
            System.out.println(student.id + " - " + student.name + " - " + student.marks);
        }
    }
}`,
      task: 'Extend the program to add, list and search student records using a unique student ID.'
    }
  ],

  // ==================================================
  // 3. DATA ANALYTICS
  // ==================================================

  'Data Analytics': [
    {
      title: 'Introduction to Data Analytics',
      objective: 'Understand data analytics and its applications.',
      topics: [
        {
          heading: 'What is Data Analytics?',
          content: 'Data analytics is the process of examining data to discover patterns, identify trends and support decisions.'
        },
        {
          heading: 'Types of Analytics',
          content: 'Descriptive analytics explains what happened. Diagnostic analytics investigates why it happened. Predictive analytics estimates what may happen.'
        },
        {
          heading: 'Data Analytics Workflow',
          content: 'A typical workflow includes collecting, cleaning, exploring, analyzing and presenting data.'
        }
      ],
      example: `# Import pandas

import pandas as pd

data = {
    "Name": ["Amit", "Riya", "Satyam"],
    "Marks": [85, 90, 78]
}

df = pd.DataFrame(data)

print(df)
print(df["Marks"].mean())`,
      task: 'Create a small dataset containing five students and their marks. Display the dataset and calculate the average.'
    },
    {
      title: 'Working with Data',
      objective: 'Load, inspect and summarize tabular data with Python libraries.',
      topics: [
        {
          heading: 'NumPy',
          content: 'NumPy provides arrays and mathematical operations for numerical computing.'
        },
        {
          heading: 'Pandas',
          content: 'Pandas provides Series and DataFrame structures for organizing and analyzing tabular data.'
        },
        {
          heading: 'Loading Datasets',
          content: 'Pandas can load CSV files using read_csv() and Excel files using read_excel().'
        }
      ],
      example: `import pandas as pd
import numpy as np

data = pd.read_csv("students.csv")

print(data.head())
print(data.info())
print(data.describe())

marks = np.array([70, 80, 90])

print("Average:", np.mean(marks))`,
      task: 'Load a CSV dataset using Pandas and display its first five rows, columns and basic statistics.'
    },
    {
      title: 'Data Cleaning',
      objective: 'Learn to identify and handle missing and duplicate data.',
      topics: [
        {
          heading: 'Missing Values',
          content: 'Missing values occur when some observations are unavailable. Pandas provides isnull(), dropna() and fillna() to handle them.'
        },
        {
          heading: 'Duplicate Records',
          content: 'Duplicate records can affect analysis. duplicated() identifies them and drop_duplicates() removes them.'
        },
        {
          heading: 'Data Transformation',
          content: 'Data transformation includes changing data types, renaming columns and converting values into useful formats.'
        }
      ],
      example: `import pandas as pd

data = {
    "Name": ["Amit", "Riya", None, "Amit"],
    "Marks": [80, None, 75, 80]
}

df = pd.DataFrame(data)

print(df.isnull().sum())

df["Name"] = df["Name"].fillna("Unknown")
df["Marks"] = df["Marks"].fillna(
    df["Marks"].mean()
)

df = df.drop_duplicates()

print(df)`,
      task: 'Create a dataset containing missing values and duplicate records. Clean it using Pandas.'
    },
    {
      title: 'Exploratory Data Analysis',
      objective: 'Summarize a dataset, explore patterns and use visualizations to understand the data.',
      topics: [
        {
          heading: 'Summarize a Dataset',
          content: 'Use row counts, column types, descriptive statistics and grouped summaries to understand the shape and quality of a dataset.'
        },
        {
          heading: 'Visualize Patterns',
          content: 'Use Matplotlib charts such as bar charts, line graphs and histograms to examine comparisons, changes and distributions.'
        },
        {
          heading: 'Interpret Findings',
          content: 'Compare summaries and charts, look for outliers or patterns, and record observations that can be checked against the data.'
        }
      ],
      example: `import matplotlib.pyplot as plt

subjects = ["Java", "Python", "DBMS"]
marks = [80, 90, 75]

plt.bar(subjects, marks)

plt.title("Student Marks")
plt.xlabel("Subjects")
plt.ylabel("Marks")

plt.show()`,
      task: 'Create a bar chart showing the marks of five students using Matplotlib.'
    },
    {
      title: 'Create a Data Analysis Report',
      objective: 'Present a reproducible analysis with clear findings, tables and visualizations.',
      topics: [
        {
          heading: 'Dataset Selection',
          content: 'Choose a dataset related to education, sales, finance or another topic of interest.'
        },
        {
          heading: 'Analysis and Findings',
          content: 'Use descriptive statistics, summaries and visualizations to understand the dataset.'
        },
        {
          heading: 'Report Structure',
          content: 'Present important findings using charts, tables and clear explanations.'
        }
      ],
      example: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("sales.csv")

print(df.head())
print(df.describe())

df.groupby("Product")["Sales"].sum().plot(
    kind="bar"
)

plt.title("Sales by Product")
plt.ylabel("Total Sales")
plt.show()`,
      task: 'Analyze a sales dataset, calculate total sales by product and create a visualization of the results.'
    }
  ],

  // ==================================================
  // 4. REACT DEVELOPMENT
  // ==================================================

  'React Development': [
    {
      title: 'Introduction to React and JSX',
      objective: 'Understand React, its features and JSX syntax.',
      topics: [
        {
          heading: 'What is React?',
          content: 'React is a JavaScript library used to build user interfaces with reusable components.'
        },
        {
          heading: 'Components',
          content: 'Components are independent and reusable parts of a user interface.'
        },
        {
          heading: 'JSX',
          content: 'JSX allows developers to write HTML-like markup inside JavaScript code.'
        }
      ],
      example: `function Welcome() {
    return (
        <div>
            <h1>Welcome to LearnHub</h1>
            <p>Start learning React.</p>
        </div>
    )
}

export default Welcome`,
      task: 'Create a React component that displays your name and a welcome message.'
    },
    {
      title: 'Components and Props',
      objective: 'Learn reusable components and passing data through props.',
      topics: [
        {
          heading: 'Functional Components',
          content: 'A functional component is a JavaScript function that returns JSX. Component names should begin with an uppercase letter.'
        },
        {
          heading: 'What are Props?',
          content: 'Props are inputs passed from a parent component to a child component.'
        },
        {
          heading: 'Reusable Components',
          content: 'Reusable components reduce code duplication and make applications easier to maintain.'
        }
      ],
      example: `function Student(props) {
    return (
        <div>
            <h2>{props.name}</h2>
            <p>{props.course}</p>
        </div>
    )
}

function App() {
    return (
        <div>
            <Student name="Satyam" course="CSE" />
            <Student name="Harsh" course="CSE" />
        </div>
    )
}

export default App`,
      task: 'Create a reusable CourseCard component that accepts a course name and description through props.'
    },
    {
      title: 'State and Event Handling',
      objective: 'Understand React state and handle user interactions.',
      topics: [
        {
          heading: 'What is State?',
          content: 'State is data managed inside a React component. When state changes, React updates the affected interface.'
        },
        {
          heading: 'useState Hook',
          content: 'The useState Hook allows functional components to create and update state values.'
        },
        {
          heading: 'Event Handling',
          content: 'React supports events such as onClick, onChange and onSubmit.'
        }
      ],
      example: `import { useState } from 'react'

function Counter() {
    const [count, setCount] = useState(0)

    return (
        <div>
            <h2>Count: {count}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>

            <button onClick={() => setCount(0)}>
                Reset
            </button>
        </div>
    )
}

export default Counter`,
      task: 'Create a counter application with Increase, Decrease and Reset buttons.'
    },
    {
      title: 'Hooks and React Forms',
      objective: 'Learn commonly used React Hooks and manage form inputs.',
      topics: [
        {
          heading: 'What are Hooks?',
          content: 'Hooks allow functional components to use React features such as state and effects.'
        },
        {
          heading: 'useEffect',
          content: 'The useEffect Hook synchronizes a component with external systems and can be used for tasks such as fetching data.'
        },
        {
          heading: 'React Forms',
          content: 'Controlled inputs use component state to manage their values and update through onChange.'
        }
      ],
      example: `import { useState, useEffect } from 'react'

function Profile() {
    const [name, setName] = useState('')

    useEffect(() => {
        document.title = name || 'My Profile'
    }, [name])

    return (
        <div>
            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
            />

            <h2>Hello, {name}</h2>
        </div>
    )
}

export default Profile`,
      task: 'Build a React form that accepts a student name and displays it on the screen.'
    },
    {
      title: 'Build a React Application',
      objective: 'Apply React concepts to develop a small application.',
      topics: [
        {
          heading: 'Application Planning',
          content: 'Identify the purpose of your application and divide its interface into reusable components.'
        },
        {
          heading: 'Managing Application Data',
          content: 'Use state to manage changing information and props to pass data between components.'
        },
        {
          heading: 'Testing the Application',
          content: 'Test user interactions, form inputs and interface updates.'
        }
      ],
      example: `import { useState } from 'react'

function TodoApp() {
    const [task, setTask] = useState('')
    const [tasks, setTasks] = useState([])

    function addTask() {
        if (task.trim() === '') return

        setTasks([...tasks, task])
        setTask('')
    }

    return (
        <div>
            <h1>My Tasks</h1>

            <input
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Enter a task"
            />

            <button onClick={addTask}>
                Add Task
            </button>

            <ul>
                {tasks.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    )
}

export default TodoApp`,
      task: 'Build a Todo application that allows users to add and display tasks.'
    }
  ],

  // ==================================================
  // 5. PYTHON PROGRAMMING
  // ==================================================

  'Python Programming': [
    {
      title: 'Python Basics and Variables',
      objective: 'Understand Python syntax, variables and basic data types.',
      topics: [
        {
          heading: 'What is Python?',
          content: 'Python is a high-level, interpreted programming language used in web development, automation, data analysis and artificial intelligence.'
        },
        {
          heading: 'Variables',
          content: 'A variable stores a value that can be used later in a program. Python does not require separate type declarations.'
        },
        {
          heading: 'Basic Data Types',
          content: 'Common Python data types include int, float, str and bool.'
        }
      ],
      example: `name = "Satyam"
age = 23
height = 5.8
is_student = True

print(name)
print(age)
print(height)
print(is_student)`,
      task: 'Create variables for your name, age and college. Print all three values.'
    },
    {
      title: 'Conditions and Loops',
      objective: 'Learn decision-making and repetition in Python.',
      topics: [
        {
          heading: 'Conditional Statements',
          content: 'The if, elif and else statements execute different instructions depending on conditions.'
        },
        {
          heading: 'For Loop',
          content: 'A for loop repeats a block of code for each item in a sequence.'
        },
        {
          heading: 'While Loop',
          content: 'A while loop continues executing while its condition remains True.'
        }
      ],
      example: `marks = 75

if marks >= 40:
    print("Pass")
else:
    print("Fail")

for number in range(1, 6):
    print(number)

count = 1

while count <= 5:
    print(count)
    count += 1`,
      task: 'Write a program that prints all even numbers from 1 to 20.'
    },
    {
      title: 'Functions and Data Structures',
      objective: 'Understand reusable functions and Python collection types.',
      topics: [
        {
          heading: 'Functions',
          content: 'A function is a reusable block of code. Define a function using def.'
        },
        {
          heading: 'Lists and Tuples',
          content: 'Lists store multiple values and can be modified. Tuples store multiple values but cannot be modified after creation.'
        },
        {
          heading: 'Dictionaries',
          content: 'A dictionary stores information in key-value pairs.'
        }
      ],
      example: `def add(a, b):
    return a + b

print(add(10, 20))

fruits = ["Apple", "Mango", "Banana"]
print(fruits[0])

student = {
    "name": "Satyam",
    "course": "CSE"
}

print(student["name"])`,
      task: 'Create a function that accepts two numbers and returns their product.'
    },
    {
      title: 'File Handling and Modules',
      objective: 'Learn to read, write and manage files in Python.',
      topics: [
        {
          heading: 'Opening Files',
          content: 'The open() function is used to work with files. Common modes include r for reading, w for writing and a for appending.'
        },
        {
          heading: 'Reading and Writing',
          content: 'Use read() to read content and write() to write text. The with statement closes files automatically.'
        },
        {
          heading: 'Modules',
          content: 'A module is a Python file containing reusable code. The import statement allows you to use it.'
        }
      ],
      example: `with open("notes.txt", "w") as file:
    file.write("Welcome to Python")

with open("notes.txt", "r") as file:
    content = file.read()

print(content)

import math

print(math.sqrt(25))`,
      task: 'Create a text file, write a short message and read the message back.'
    },
    {
      title: 'Build a Python Mini Project',
      objective: 'Apply Python fundamentals in a practical application.',
      topics: [
        {
          heading: 'Project Planning',
          content: 'Identify the problem your application will solve and decide what information it needs.'
        },
        {
          heading: 'Program Structure',
          content: 'Divide the application into smaller functions. Use variables, conditions, loops and data structures.'
        },
        {
          heading: 'Testing',
          content: 'Test your program with different inputs, including invalid inputs, to identify errors.'
        }
      ],
      example: `name = input("Enter student name: ")

marks = []

for i in range(3):
    score = float(input("Enter subject marks: "))
    marks.append(score)

average = sum(marks) / len(marks)

print("Student:", name)
print("Average:", average)

if average >= 40:
    print("Result: Pass")
else:
    print("Result: Fail")`,
      task: 'Build a student marks calculator that accepts student details and calculates the average.'
    }
  ],

  // ==================================================
  // 6. DATABASE MANAGEMENT
  // ==================================================

  'Database Management': [
    {
      title: 'Database Fundamentals',
      objective: 'Understand databases, DBMS concepts and basic SQL commands.',
      topics: [
        {
          heading: 'What is a Database?',
          content: 'A database is an organized collection of information that can be stored, accessed and managed efficiently.'
        },
        {
          heading: 'What is DBMS?',
          content: 'A Database Management System is software used to create, store, retrieve and manage data. Examples include Oracle, MySQL and PostgreSQL.'
        },
        {
          heading: 'Introduction to SQL',
          content: 'SQL stands for Structured Query Language. It is used to communicate with relational databases.'
        }
      ],
      example: `CREATE TABLE Students (
    student_id INT PRIMARY KEY,
    name VARCHAR(100),
    course VARCHAR(50),
    marks INT
);

INSERT INTO Students
VALUES (1, 'Satyam', 'CSE', 85);

SELECT * FROM Students;`,
      task: 'Create a Students table with student ID, name, course and marks. Insert three records and display them.'
    },
    {
      title: 'Tables and SQL Commands',
      objective: 'Create tables and use SQL commands to add, update and query relational data.',
      topics: [
        {
          heading: 'Create Tables',
          content: 'CREATE TABLE defines columns and data types. Primary keys identify rows, while NOT NULL and UNIQUE constraints enforce important rules.'
        },
        {
          heading: 'Insert and Update Data',
          content: 'INSERT adds rows to a table. UPDATE changes selected rows and should use a WHERE clause to target the intended records.'
        },
        {
          heading: 'Query Data',
          content: 'SELECT retrieves rows, WHERE filters them, ORDER BY sorts results and GROUP BY summarizes matching values.'
        }
      ],
      example: `CREATE TABLE Students (
    student_id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    course VARCHAR(50),
    marks INT
);

INSERT INTO Students (student_id, name, course, marks)
VALUES (1, 'Asha', 'CSE', 85);

UPDATE Students SET marks = 90 WHERE student_id = 1;

SELECT * FROM Students;

SELECT * FROM Students
WHERE marks >= 75;

SELECT * FROM Students
ORDER BY marks DESC;

SELECT course, AVG(marks)
FROM Students
GROUP BY course;`,
      task: 'Write SQL queries to filter students by marks, sort them in descending order and calculate average marks by course.'
    },
    {
      title: 'Joins and Subqueries',
      objective: 'Combine rows from related tables and use a query result inside another query.',
      topics: [
        {
          heading: 'INNER JOIN',
          content: 'INNER JOIN returns rows with matching key values in both tables. Join conditions should compare the related primary and foreign keys.'
        },
        {
          heading: 'LEFT JOIN',
          content: 'LEFT JOIN returns every row from its left table and matching rows from the right table; unmatched right-side values are NULL.'
        },
        {
          heading: 'Subqueries',
          content: 'A subquery is a SELECT statement nested inside another query. It can provide a value or set of rows for filtering and comparison.'
        }
      ],
      example: `CREATE TABLE Students (
    student_id INT PRIMARY KEY,
    name VARCHAR(100),
    marks INT
);

CREATE TABLE Courses (
    course_id INT PRIMARY KEY,
    course_name VARCHAR(100)
);

CREATE TABLE Enrollments (
    enrollment_id INT PRIMARY KEY,
    student_id INT NOT NULL,
    course_id INT,
    FOREIGN KEY (student_id)
        REFERENCES Students(student_id),
    FOREIGN KEY (course_id)
        REFERENCES Courses(course_id)
);

SELECT
    Students.name,
    Courses.course_name
FROM Students
INNER JOIN Enrollments
    ON Students.student_id = Enrollments.student_id
INNER JOIN Courses
    ON Enrollments.course_id = Courses.course_id;

SELECT name, marks
FROM Students
WHERE marks > (SELECT AVG(marks) FROM Students);`,
      task: 'Use a JOIN to display each student with their course, then use a subquery to find students whose marks exceed the class average.'
    },
    {
      title: 'Normalization and Relationships',
      objective: 'Reduce data duplication and model reliable relationships between database tables.',
      topics: [
        {
          heading: 'Database Normalization',
          content: 'Normalization organizes database tables to reduce unnecessary duplication and improve data consistency.'
        },
        {
          heading: 'Normal Forms',
          content: '1NF requires atomic values. 2NF removes partial dependencies. 3NF removes transitive dependencies.'
        },
        {
          heading: 'Relationships',
          content: 'One-to-one, one-to-many and many-to-many relationships describe how records connect. Foreign keys and junction tables implement these relationships.'
        }
      ],
      example: `CREATE TABLE Departments (
    department_id INT PRIMARY KEY,
    department_name VARCHAR(100) UNIQUE
);

CREATE TABLE Students (
    student_id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    department_id INT,
    FOREIGN KEY (department_id)
        REFERENCES Departments(department_id)
);`,
      task: 'Explain 1NF, 2NF and 3NF, then design a Students and Departments relationship using a foreign key.'
    },
    {
      title: 'Build a Database Project',
      objective: 'Apply SQL and database design concepts in a practical application.',
      topics: [
        {
          heading: 'Database Design',
          content: 'Identify the information your application needs and design tables with appropriate columns and keys.'
        },
        {
          heading: 'SQL Implementation',
          content: 'Create tables, insert records, retrieve information and update or delete records using SQL.'
        },
        {
          heading: 'Testing and Validation',
          content: 'Test queries, verify relationships and check that database constraints work correctly.'
        }
      ],
      example: `CREATE TABLE Library (
    book_id INT PRIMARY KEY,
    title VARCHAR(100),
    author VARCHAR(100),
    available BOOLEAN
);

INSERT INTO Library
VALUES
(1, 'Database Systems', 'Navathe', TRUE),
(2, 'Java Programming', 'Herbert Schildt', TRUE);

SELECT * FROM Library
WHERE available = TRUE;

UPDATE Library
SET available = FALSE
WHERE book_id = 1;`,
      task: 'Build a Library Management database with tables for books and members. Add records and write queries to manage book availability.'
    }
  ]
}

export default lessons
