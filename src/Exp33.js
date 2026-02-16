import React from "react";

// Base Class
class Person {
  constructor(name) {
    this.name = name;
  }

  getRole() {
    return "Person";
  }
}

// Student Class
class Student extends Person {
  getRole() {
    return "Student";
  }
}

// Teacher Class
class Teacher extends Person {
  getRole() {
    return "Teacher";
  }
}

export default function Exp33() {
  const people = [
    new Student("Amit"),
    new Teacher("Mrs. Sharma"),
    new Person("Guest User")
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Person Class Hierarchy</h1>

      <ul>
        {people.map((p, index) => (
          <li key={index}>
            Name: {p.name} — Role: {p.getRole()}
          </li>
        ))}
      </ul>
    </div>
  );
}
