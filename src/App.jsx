// To render the components [all task 1-13 day 27 react task]

import React, { Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";

// Lazy components with chunk name - task 13
const Header = React.lazy(() =>
  import(
    /* webpackChunkName: "header-chunk" */ "./components/Header"
  )
);
const Footer = React.lazy(() => import("./components/Footer"));

const Home = React.lazy(() => import("./pages/Home"));
const About = React.lazy(() => import("./pages/About"));

function App() {
  // Dynamic import inside event handler - task 10 and 11
  const handleClick = async () => {
    const module = await import("./utils/heavyCalculation.jsx");
    alert(module.heavyCalculation());
  };

  return (
      <BrowserRouter>
        <ErrorBoundary>
          <Suspense fallback={<p>Loading application...</p>}>
            <Header />

            <button onClick={handleClick} style={{ backgroundColor: "green", color: "white" }}>Run Heavy Task</button>

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
            </Routes>

            <Footer />
          </Suspense>
        </ErrorBoundary>
      </BrowserRouter>
  );
}

export default App;
