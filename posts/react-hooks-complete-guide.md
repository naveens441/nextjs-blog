---
title: "React Hooks: A Complete Guide"
slug: "react-hooks-complete-guide"
topics: ["react"]
readTime: 12
date: "2025-12-05"
excerpt: "Deep dive into React Hooks - useState, useEffect, useContext, and custom hooks for modern React development."
---

# React Hooks: A Complete Guide

React Hooks transformed functional components, enabling state and lifecycle features without classes. Let's explore the essential hooks.

## useState

The most fundamental hook for adding state to functional components:

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

## useEffect

Handle side effects like data fetching, subscriptions, and DOM manipulation:

```jsx
import { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    fetch(`/api/users/${userId}`)
      .then(res => res.json())
      .then(data => setUser(data));
      
    return () => {
      // Cleanup function
    };
  }, [userId]); // Dependency array
  
  return user ? <h1>{user.name}</h1> : <p>Loading...</p>;
}
```

## useContext

Access context values without prop drilling:

```jsx
const ThemeContext = React.createContext('light');

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>Themed Button</button>;
}
```

## Custom Hooks

Extract reusable logic into custom hooks:

```jsx
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initialValue;
  });
  
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  
  return [value, setValue];
}
```

## Rules of Hooks

1. Only call hooks at the top level
2. Only call hooks from React functions
3. Name custom hooks starting with "use"

Master these hooks and you'll write cleaner, more maintainable React code!
