function ProfileDetails(props) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>Profile Details</h3>
      <p><strong>Name:</strong> {props.name}</p>
      <p><strong>Email:</strong> {props.email}</p>
      <p><strong>Department:</strong> {props.department}</p>
    </div>
  );
}

export default ProfileDetails;
