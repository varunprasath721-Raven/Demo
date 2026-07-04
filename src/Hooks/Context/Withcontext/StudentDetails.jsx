import React, { useContext } from "react";
import ContactInformation from "./ContactInformation";
import { StudentContext } from "./Student"; 

export default function StudentDetails() {
  const { subjects, contactInformation } = useContext(StudentContext);

  return (
    <div>
      <h3>Subjects</h3>
      <ul className="subject">
        {subjects.map((subject, index) => (
          <li key={index}>{subject}</li>
        ))}
      </ul>
      <ContactInformation />
    </div>
  );
}
j