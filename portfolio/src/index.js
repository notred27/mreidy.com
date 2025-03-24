import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './App.css';
import reportWebVitals from './reportWebVitals';
import Home from './pages/home/Home';
import ErrorPage from './pages/ErrorPage';
import Contact from './pages/Contact';

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import About from './pages/about/About';
import Experience from './pages/Experience';
import Papers from './pages/papers/Papers';
import Projects from './pages/Projects';


const root = ReactDOM.createRoot(document.getElementById('root'));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/about",
    element: <About />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/experience",
    element: <Experience />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/projects",
    element: <Projects />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/papers",
    element: <Papers />,
    errorElement: <ErrorPage />,
  },

  {
    path: "/contact",
    element: <Contact />,
    errorElement: <ErrorPage />,
  },
]);

root.render(
  <React.StrictMode>
    <RouterProvider router={router} />

  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
