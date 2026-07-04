

import React from "react";
import {studentData} from '../../data'
import StudentDetails from "./StudentDetails";
import "../../Context/Student.css";

export default function Student() {
  return (
    <div>
      <h1>Student Details without useContext Hook</h1>
      <div className="student-detail">
        <p><b>Name:</b> {studentData.name}</p>
        <p><b>Age:</b> {studentData.age}</p>
        <p><b>Department:</b> {studentData.department}</p>
        <StudentDetails
          subjects={studentData.subjects}
          contactInformation={studentData.contactInformation}
        />
      </div>
    </div>
  );
}
