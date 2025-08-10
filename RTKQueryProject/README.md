# RTK Query Student Management App

This is a React application for managing student data using Redux Toolkit Query (RTK Query), React Router, and React Toastify.  
It demonstrates CRUD operations (Create, Read, Update, Delete) with a mock API.

---

## Features

- **View Students:** Fetch and display a list of students.
- **Search Students:** Filter students by name or email.
- **Create Student:** Add new students.
- **Update Student:** Edit student details.
- **Delete Student:** Remove students.
- **Notifications:** Success/error messages using React Toastify.
- **Routing:** Navigation between pages using React Router.

---

## Tech Stack

- [React](https://react.dev/)
- [Redux Toolkit & RTK Query](https://redux-toolkit.js.org/)
- [React Router DOM](https://reactrouter.com/)
- [React Toastify](https://fkhadra.github.io/react-toastify/)
- [MockAPI](https://mockapi.io/) (for backend)

---

## Getting Started

### 1. Clone the repository

```
git clone <your-repo-url>
cd RTKQueryProject
```

### 2. Install dependencies

```
npm install
```

### 3. Start the development server

```
npm run dev
```

---

## Project Structure

```
src/
  app/
    store.jsx                # Redux store setup
  components/
    Navbar.jsx               # Navigation bar
    read.jsx                 # Student list & search
    CreateStudent.jsx        # Add new student
  features/
    student.slice.jsx        # RTK Query API slice & search slice
  App.jsx                    # Main app component
```

---

## RTK Query Setup

- The API slice is defined in `src/features/student.slice.jsx`.
- Endpoints for fetching, creating, updating, and deleting students.
- Search term is managed via a Redux slice.



---


## Usage

- **View Students:** Go to the home page (`/`).
- **Add Student:** Click "Create Student" in the navbar.
- **Edit/Delete:** Use buttons in the student list.

---

## API

- Uses [MockAPI](https://mockapi.io/) for demonstration.
- Base URL: `https://689478cebe3700414e135109.mockapi.io/crud`

---

## Author

Muhammad Fahad Zaman