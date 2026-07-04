
export default function ContactInformation({ contactInformation }) {
  const { phoneNo, address } = contactInformation;
  return (
    <div>
      <h3>Contact Information:</h3>
      <p>Phone No: {phoneNo}</p>
      <p>Address: {address}</p>
    </div>
  );
}
