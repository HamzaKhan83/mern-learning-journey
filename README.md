# MERN Learning Journey 🚀

A hands-on journey into full-stack web development, documenting my progress as I learn and build projects using the MERN stack.

This repository contains my daily coding practice, learning exercises, revision tasks, concepts, and projects as I work towards becoming a full-stack developer.

## 🎯 Goal

Develop strong full-stack development skills through consistent practice, practical projects, and understanding concepts rather than simply copying code.

## 🛠️ Technologies

| Technology  | Status                                |
| ----------- | ------------------------------------- |
| HTML5       | Basics                                |
| CSS3        | Layouts and Styling                   |
| JavaScript  | Learning                              |
| React.js    | Fundamentals, Routing and Context API |
| Node.js     | Upcoming                              |
| Express.js  | Upcoming                              |
| MongoDB     | Upcoming                              |
| Material UI | Upcoming                              |

## 📚 Learning Progress

### React.js

#### Day 1–2: React Fundamentals and Components

- [x] Project setup using Vite
- [x] Understanding React project structure
- [x] Components and JSX
- [x] Creating reusable components
- [x] Props and passing data between components
- [x] Props destructuring and default values
- [x] Component composition
- [x] Understanding and using children props

#### Day 3: Events and State Management

- [x] Event handling and onClick
- [x] State management using useState
- [x] Functional state updates
- [x] Understanding React re-rendering
- [x] Understanding independent component state
- [x] Practical Counter component
- [x] Product Quantity and Inventory Management component

#### Day 4: Conditional Rendering and Lists

- [x] Conditional rendering (if/else, ternary, logical AND)
- [x] Rendering lists using map()
- [x] Understanding unique keys in React
- [x] Filtering arrays using filter()
- [x] Method chaining (filter() and map())
- [x] Building an Inventory component with product availability and stock filtering

#### Day 5: Forms and Controlled Components

- [x] Controlled components and multiple input fields
- [x] Handling form submissions using onSubmit
- [x] Preventing default form behavior using preventDefault()
- [x] Creating product objects from form inputs
- [x] Updating arrays immutably using the spread operator
- [x] Dynamically rendering submitted products using map()
- [x] Resetting form inputs after submission
- [x] Basic form validation and improvements
- [x] Understanding derived values from state

#### Day 6: useEffect and Side Effects

- [x] Understanding side effects and useEffect
- [x] Understanding useEffect dependency arrays
- [x] Running effects when specific dependencies change
- [x] Understanding effect cleanup functions
- [x] Using setInterval() and clearInterval()
- [x] Building a Timer component using useEffect
- [x] Building a TitleTracker component using useEffect
- [x] Day 6 final assessment

#### Day 7: API Integration

- [x] Understanding APIs and HTTP methods (GET, POST, PUT, PATCH, DELETE)
- [x] Understanding async/await and Promises
- [x] API integration using Fetch
- [x] Loading states and conditional rendering
- [x] Error handling using try/catch/finally
- [x] HTTP response validation using response.ok
- [x] Installing and configuring Axios
- [x] Making GET requests using Axios
- [x] Understanding response.data and automatic JSON parsing
- [x] Comparing Fetch API and Axios
- [x] Rendering API data dynamically using map()

#### React Revision

- [x] Revising React fundamentals from Days 1–7
- [x] Practical ProductCard exercise using props and children
- [x] Inventory revision exercise using filter() and reduce()
- [x] Product form revision using controlled components
- [x] API integration revision using Fetch
- [x] API integration revision using Axios
- [x] Loading and error handling practice

#### Day 8: React Router

- [x] Installing and configuring React Router
- [x] Understanding BrowserRouter, Routes and Route
- [x] Client-side navigation using Link
- [x] Programmatic navigation using useNavigate()
- [x] Dynamic routes and URL parameters
- [x] Retrieving route parameters using useParams()
- [x] Nested routes and shared layouts
- [x] Understanding and implementing Outlet
- [x] Active navigation using NavLink
- [x] Handling active navigation states
- [x] Creating 404 pages using wildcard routes
- [x] Understanding route parameters vs query parameters
- [x] Reading query parameters using useSearchParams()
- [x] Updating query parameters using setSearchParams()
- [x] Preserving existing query parameters using URLSearchParams
- [x] Day 8 final assessment

#### Day 9: Context API and Shared State

- [x] Understanding prop drilling
- [x] Understanding the problems caused by excessive prop drilling
- [x] Understanding React Context API
- [x] Creating context using createContext()
- [x] Providing shared data using Context Provider
- [x] Accessing context using useContext()
- [x] Sharing state across multiple components
- [x] Updating shared state using setState through Context
- [x] Understanding Provider scope and component access
- [x] Understanding how context updates trigger component re-renders

#### Upcoming React Topics

- [ ] useRef, useMemo and useCallback
- [ ] Custom Hooks
- [ ] CSS fundamentals and responsive layouts
- [ ] Material UI (MUI)
- [ ] Authentication UI and protected routes
- [ ] Building a complete React dashboard application
- [ ] React final project and assessment

### Backend Development

- [ ] Node.js fundamentals
- [ ] Node.js modules and npm
- [ ] Understanding HTTP and REST architecture
- [ ] Express.js fundamentals
- [ ] Express routing and middleware
- [ ] REST API development
- [ ] CRUD operations
- [ ] Request validation and error handling
- [ ] Postman and API testing
- [ ] MongoDB fundamentals
- [ ] MongoDB CRUD operations
- [ ] Mongoose schemas and models
- [ ] Database integration
- [ ] Authentication and authorization

### Full-Stack MERN Development

- [ ] Connecting React frontend with Express backend
- [ ] API integration using Axios
- [ ] Building complete CRUD functionality
- [ ] User registration and login
- [ ] Password hashing using bcrypt
- [ ] JWT authentication
- [ ] Protected frontend and backend routes
- [ ] Inventory and Order Management System
- [ ] Search, filtering and pagination
- [ ] Testing and debugging
- [ ] Deployment and production configuration

## 📁 Project Structure

```text
mern-learning-journey/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── DashboardCard.jsx
│   │   ├── NavBar.jsx
│   │   ├── SideBar.jsx
│   │   ├── WelcomeMessage.jsx
│   │   ├── CardContainer.jsx
│   │   ├── Counter.jsx
│   │   ├── ProductQuantity.jsx
│   │   ├── ProductAvailability.jsx
│   │   ├── Inventory.jsx
│   │   ├── ProductForm.jsx
│   │   ├── EffectDemo.jsx
│   │   ├── Timer.jsx
│   │   ├── TitleTracker.jsx
│   │   └── ProductApi.jsx
│   │
│   ├── revision/
│   │   ├── ProductCard.jsx
│   │   ├── InventoryRevision.jsx
│   │   ├── ProductFormRevision.jsx
│   │   ├── ProductApiRevision.jsx
│   │   ├── PropDrilling.jsx
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── Orders.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── DashboardLayout.jsx
│   │   └── NotFound.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

**Note:** The `components/` folder contains the original learning components, while `revision/` contains practical revision exercises and React Router pages/layouts.

## ▶️ Running the Project

### 1. Clone the repository

```bash
git clone https://github.com/HamzaKhan83/mern-learning-journey.git
```

### 2. Navigate into the project

```bash
cd mern-learning-journey
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will be available at the local URL displayed in your terminal, usually:

`http://localhost:5173`

## 📈 Development Approach

My learning approach focuses on:

- Understanding concepts before implementing them.
- Writing code independently through practice exercises.
- Building reusable and maintainable components.
- Learning through hands-on projects.
- Understanding React state, component rendering, and data flow.
- Understanding side effects and component lifecycle behavior.
- Learning frontend and backend communication through APIs.
- Practicing routing and application navigation.
- Using Git and GitHub to track development progress.
- Maintaining consistent and meaningful commits.

## 📅 Progress Tracking

This repository will continuously evolve as I learn new technologies and complete projects.

Each milestone will include practical implementations, code improvements, revision exercises, and documentation.

## 📝 P.S. — Learning in Progress

This repository is actively being developed as part of my learning journey. Some files, components, or code implementations may be experimental, temporary, or included purely for practice and understanding specific concepts. They may not all be necessary in a production application.

The focus is on learning, experimenting, making mistakes, and improving with every milestone.

---

**From React fundamentals to full-stack MERN development — one commit at a time.** 💻
