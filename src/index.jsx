import React from 'react';

import { createBrowserRouter, Outlet, RouterProvider, ScrollRestoration } from "react-router-dom";
import ReactDOM from 'react-dom/client';

import Home from './pages/home/Home';
import Contact from './pages/contact/Contact.jsx';
import About from './pages/about/About';
import Experience from './pages/Experience';
import Papers from './pages/papers/Papers';
import PaperPage from './pages/papers/PaperPage.jsx';
import Projects from './pages/projects/Projects';
import ProjectPage from './pages/projects/ProjectPage.jsx';
import ErrorPage from './pages/errors/ErrorPage';

import './analytics.js';





import './index.css';
import './App.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

// Lives above the pages so saved scroll positions survive moving between them
function Root() {
  return (
    <>
      <Outlet />
      <ScrollRestoration />
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/experience",
        element: <Experience />,
      },
      {
        path: "/projects",
        element: <Projects />,
      },
      {
        path: "/papers",
        element: <Papers />,
      },

      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "*",
        element: <ErrorPage />,
      },
      {
        path: "/projects/:slug",
        element: <ProjectPage />,
      },
      {
        path: "/papers/:slug",
        element: <PaperPage />,
      },
    ],
  },
]);

root.render(
  <React.StrictMode>
    <RouterProvider router={router} />

  </React.StrictMode>
);



