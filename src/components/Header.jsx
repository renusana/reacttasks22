// Task 1: Intro of Code Splitting:

// Code splitting is a performance optimization technique where your application’s JavaScript is divided into smaller chunks and loaded only when needed, 
// instead of loading the entire app at once.
// React supports code splitting using React.lazy(), Suspense, and dynamic imports.
// Performance:

// Faster initial page load.
// Smaller Javascript bundle size.
// Loads components only when required.

// Task 2: Create react app
// Task 3: Folder Structure

// Task 4: Component Creation (Header)

export default function Header() {
    return <h1 style={{ color: "orange" }}>Welcome to Code Splitting Task</h1>;
}

