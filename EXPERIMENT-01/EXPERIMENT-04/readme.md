# React Student Management System

## Aim
To develop a React application for a Student Management System with multiple pages (Registration, Login, Contact, About) and implement routing for navigation.[web:3]

## Objectives
- Understand React components basics.
- Implement client-side routing with React Router.
- Create multi-page navigation in a SPA.
- Design reusable components for student portal.[web:3]

## Software Requirements
- Node.js
- React.js
- VS Code
- Chrome/Edge/Firefox[web:3]

## Theory
React.js builds interactive UIs via components. As an SPA, use React Router for navigation:

- `BrowserRouter`
- `Routes`
- `Route`
- `Link`

No full page reloads needed.[web:3][web:4]

## Procedure
1. Install Node.js.
2. `npx create-react-app student-management`
3. `cd student-management`
4. `npm install react-router-dom`
5. Create components: `Home.js`, `Login.js`, `Register.js`, `Contact.js`, `About.js`[web:3]
6. Configure routing in `App.js` (React Router v6 example):
   ```jsx
   import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
   import Home from './Home';
   // ... other imports

   function App() {
     return (
       <Router>
         <nav>
           <Link to="/">Home</Link> | <Link to="/login">Login</Link> | <Link to="/register">Register</Link> | <Link to="/contact">Contact</Link> | <Link to="/about">About</Link>
         </nav>
         <Routes>
           <Route path="/" element={<Home />} />
           <Route path="/login" element={<Login />} />
           <Route path="/register" element={<Register />} />
           <Route path="/contact" element={<Contact />} />
           <Route path="/about" element={<About />} />
         </Routes>
       </Router>
     );
   }
   export default App;
   ```
7. `npm start`[web:4][web:10]

## Sample Components
**Home.js**:
```jsx
import React from 'react';
const Home = () => <div><h1>Welcome to Student Management System</h1></div>;
export default Home;
```
(Similar for others with forms/content).[web:3]

## Result
Successfully built with routing. Access pages via navbar.[web:3]

## Conclusion
- Component-based architecture.
- React Router enables smooth SPA navigation.
- Great for portfolio—extend with MERN backend next![web:3]

## Future Enhancements
- Add state management (useState/useContext).
- Integrate backend API for real student CRUD.
- Deploy to Vercel/Netlify.