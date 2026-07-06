import React from "react";

function info() {
  const details = {
    name: "Jayaprakash",
    age: 30,
    city: "Hyderabad"
  };

  return (
    <div>
      <h1>My Profile</h1>

      <h2>Personal Information</h2>
      <p>Name: {details.name}</p>
      <p>Age: {details.age}</p>
      <p>City: {details.city}</p>

      <h2>Skills</h2>
      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>React</li>
      </ul>

      <h2>Hobbies</h2>
      <ol>
        <li>Coding</li>
        <li>Reading</li>
        <li>Learning New Technologies</li>
      </ol>
    </div>
  );
}

export default info;