
import React, { createContext } from 'react';
import {studentData} from '../../data'
import StudentDetails from "./StudentDetails";
import "../../Context/Student.css";


export const StudentContext = createContext();

export default function Student() {
  return (
    <StudentContext.Provider value={studentData}>
      <div>
        <h1>Student Details with useContext Hook</h1>
        <div className="student-detail">
          <h3>Name:</h3>
          <p>{studentData.name}</p>

          <h3>Age:</h3>
          <p>{studentData.age}</p>

          <h3>Department:</h3>
          <p>{studentData.department}</p>

          <StudentDetails />
        </div>
      </div>
    </StudentContext.Provider>
  );
}
