---
title: "Understanding Java Streams API"
slug: "java-streams-api"
topics: ["java"]
readTime: 10
date: "2025-11-28"
excerpt: "Master the Java Streams API for elegant and efficient data processing with functional programming concepts."
---

# Understanding Java Streams API

Java Streams, introduced in Java 8, revolutionized how we process collections. They provide a declarative approach to data manipulation.

## What Are Streams?

Streams represent a sequence of elements that support sequential and parallel aggregate operations. They don't store data; they convey elements from a source through a pipeline of operations.

## Creating Streams

```java
// From a collection
List<String> names = Arrays.asList("Alice", "Bob", "Charlie");
Stream<String> stream = names.stream();

// From values
Stream<String> valueStream = Stream.of("a", "b", "c");

// From an array
String[] array = {"x", "y", "z"};
Stream<String> arrayStream = Arrays.stream(array);
```

## Common Operations

### Filtering

```java
List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6);
List<Integer> evens = numbers.stream()
    .filter(n -> n % 2 == 0)
    .collect(Collectors.toList());
// Result: [2, 4, 6]
```

### Mapping

```java
List<String> upperNames = names.stream()
    .map(String::toUpperCase)
    .collect(Collectors.toList());
// Result: ["ALICE", "BOB", "CHARLIE"]
```

### Reducing

```java
int sum = numbers.stream()
    .reduce(0, Integer::sum);
// Result: 21
```

## Best Practices

1. Avoid side effects in stream operations
2. Prefer method references when possible
3. Use parallel streams for large datasets
4. Don't reuse streams

Streams make your code more readable and maintainable!
