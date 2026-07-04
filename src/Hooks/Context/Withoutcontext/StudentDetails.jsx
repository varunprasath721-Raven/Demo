
import ContactInformation from "./ContactInformation";

export default function StudentDetails({ subjects, contactInformation }) {
  return (
    <div>
      <h3>Subjects</h3>
      <ul className="subject">
        {subjects.map((subject, index) => {
          return <li key={index}>{subject}</li>;
        })}
      </ul>
      <ContactInformation contactInformation={contactInformation} />
    </div>
  );
}
