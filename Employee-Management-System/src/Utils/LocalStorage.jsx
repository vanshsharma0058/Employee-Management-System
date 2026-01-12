const employee = [
  {
    id: 1,
    firstName: "Arjun",
    email: "employee@example.com",
    password: "123",
    tasks: [
      {
        active: false,
        newTask: false,
        failed: false,
        completed: true,
        title: "Prepare Weekly Report",
        description: "Generate and submit weekly performance report.",
        date: "2025-01-10",
        category: "Reporting",
      },
      {
        active: false,
        newTask: false,
        failed: true,
        completed: false,
        title: "Attend Team Meeting",
        description: "Participate in the internal discussion meeting.",
        date: "2025-01-08",
        category: "Meetings",
      },
      {
        active: true,
        newTask: false,
        failed: true,
        completed: false,
        title: "Client Follow-Up",
        description: "Call client regarding incomplete documentation.",
        date: "2025-01-06",
        category: "Client Work",
      },
    ],
  },

  {
    id: 2,
    firstName: "Vikram",
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        failed: false,
        completed: false,
        title: "Fix UI Bug",
        description: "Resolve header alignment issue on homepage.",
        date: "2025-01-09",
        category: "Development",
      },
      {
        active: false,
        newTask: false,
        failed: false,
        completed: false,
        title: "Review Pull Requests",
        description: "Review PRs submitted by project team.",
        date: "2025-01-05",
        category: "Code Review",
      },
      {
        active: true,
        newTask: false,
        failed: false,
        completed: false,
        title: "API Integration",
        description: "Integrate payment API in dashboard.",
        date: "2025-01-07",
        category: "Development",
      },
      {
        active: false,
        newTask: false,
        failed: true,
        completed: false,
        title: "Write Docs",
        description: "Failed to complete API documentation on time.",
        date: "2025-01-03",
        category: "Documentation",
      },
    ],
  },

  {
    id: 3,
    firstName: "Rohit",
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: false,
        failed: false,
        completed: false,
        title: "Database Backup",
        description: "Backup main database to secure server.",
        date: "2025-01-04",
        category: "Database",
      },
      {
        active: true,
        newTask: true,
        failed: false,
        completed: false,
        title: "Server Monitoring",
        description: "Monitor server load and performance.",
        date: "2025-01-09",
        category: "Server",
      },
      {
        active: false,
        newTask: false,
        failed: true,
        completed: false,
        title: "Security Scan",
        description: "Failed to complete vulnerability scanning.",
        date: "2025-01-02",
        category: "Security",
      },
    ],
  },

  {
    id: 4,
    firstName: "Sanya",
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        failed: false,
        completed: false,
        title: "Write Blog Post",
        description: "Draft a blog on React performance optimization.",
        date: "2025-01-10",
        category: "Content",
      },
      {
        active: false,
        newTask: false,
        failed: false,
        completed: false,
        title: "Social Media Update",
        description: "Update LinkedIn and Instagram posts.",
        date: "2025-01-07",
        category: "Marketing",
      },
      {
        active: false,
        newTask: false,
        failed: true,
        completed: false,
        title: "Keyword Research",
        description: "Unable to complete SEO keyword analysis.",
        date: "2025-01-05",
        category: "SEO",
      },
    ],
  },

  {
    id: 5,
    firstName: "Karan",
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: false,
        failed: false,
        completed: false,
        title: "Test Mobile App",
        description: "Perform QA testing for mobile application.",
        date: "2025-01-08",
        category: "Testing",
      },
      {
        active: false,
        newTask: true,
        failed: false,
        completed: false,
        title: "Bug Reporting",
        description: "Log bugs found during testing.",
        date: "2025-01-06",
        category: "Testing",
      },
      {
        active: false,
        newTask: false,
        failed: true,
        completed: false,
        title: "Automation Setup",
        description: "Failed to create automation test script.",
        date: "2025-01-02",
        category: "Testing Automation",
      },
    ],
  },
];
function updateTaskCounts() {
  employee.forEach((emp) => {
    emp.taskCount = {
      active: emp.tasks.filter((t) => t.active).length,
      newTask: emp.tasks.filter((t) => t.newTask).length,
      failed: emp.tasks.filter((t) => t.failed).length,
      completed: emp.tasks.filter((t) => t.completed).length,
    };
  });
}
updateTaskCounts();

const admin = [
  {
    id: 1,
    email: "admin@example.com",
    password: "123",
  },
];

export const setLocalstorage = () => {
  localStorage.setItem("employees", JSON.stringify(employee));
  localStorage.setItem("admins", JSON.stringify(admin));
};
export const getLocalstorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admins = JSON.parse(localStorage.getItem("admins"));
  return { employees, admins };
};
