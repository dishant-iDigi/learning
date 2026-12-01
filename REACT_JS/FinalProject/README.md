# Employee Management System (EMS)

A role-based Employee Task Management web application built with **React**, **Vite**, **Tailwind CSS v4**, and **Browser `localStorage`**.

---

## Features

- **Role-Based Authentication**
  - Log in as an **Admin** or an **Employee** with session persistence in `localStorage`.
- **Admin Dashboard**
  - Create and assign new tasks to employees (title, date, assignee, category, description).
  - View a summary table of all employees and their task counts (`Active`, `Completed`, `Failed`, `New`).
- **Employee Dashboard**
  - View personal task statistics (`New Task`, `Accepted Task`, `Completed Task`, `Failed Task`).
  - Browse assigned task cards and mark active tasks as **Completed** or **Failed** with live state and `localStorage` updates.

---

## Tech Stack

- **React 19** (`useState`, `useEffect`, `useContext`, Context API)
- **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Browser `localStorage`** for client-side data persistence

---

## Project Structure

```text
src/
├── components/
│   ├── Auth/
│   │   └── Login.jsx              # Login form
│   ├── Dashboard/
│   │   ├── AdminDashboard.jsx     # Admin view (CreateTask + AllTask)
│   │   └── EmployeeDashboard.jsx  # Employee view (TaskListNumbers + TaskList)
│   ├── Header/
│   │   └── Header.jsx             # Greeting & Log Out button
│   └── TaskList/
│       ├── AllTask/
│       │   └── AllTask.jsx        # Admin overview table of all employees
│       ├── AcceptTask.jsx         # Active task card (Mark Completed / Failed)
│       ├── CompleteTask.jsx       # Completed task card
│       ├── CreateTask.jsx         # Admin task creation form
│       ├── FailedTask.jsx         # Failed task card
│       ├── NewTask.jsx            # New task card
│       ├── TaskList.jsx           # Horizontal task card list
│       └── TaskListNumbers.jsx    # Summary count cards
├── context/
│   └── AuthProvider.jsx           # Global auth/employees context
├── utils/
│   └── LocalStorage.jsx           # Seed data & localStorage helpers
├── App.jsx                        # Main app routing & auth logic
├── index.css                      # Tailwind CSS entry & base styles
└── main.jsx                       # React root mount
```

---

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Available Scripts**
   - `npm run dev` — Start Vite dev server
   - `npm run build` — Build production bundle into `dist/`
   - `npm run preview` — Preview the production build locally
   - `npm run lint` — Run ESLint checks

---

## Demo Login Credentials

### Admin
- **Email:** `admin@e.com`
- **Password:** `123`

### Employees *(Password for all: `123`)*
| Name  | Email |
| :---  | :--- |
| Arjun | `e@e.com` |
| Sneha | `employee2@example.com` |
| Ravi  | `employee3@example.com` |
| Priya | `employee4@example.com` |
| Karan | `employee5@example.com` |

---

## Resetting Demo Data

All tasks and login sessions are stored in the browser's `localStorage`. To reset the app back to the initial seed data, run `localStorage.clear()` in your browser's DevTools Console and refresh the page.
