import Header from "./components/Header";
import ProfileDetails from "./components/ProfileDetails";
import Footer from "./components/Footer";
import LoginStatus from "./components/LoginStatus";

function App() {
  return (
    <div>
      <Header />

      <ProfileDetails
        name="Diksha Yadav"
        email="diksha@gmail.com"
        department="Computer Science"
      />

      <LoginStatus />

      <Footer />
    </div>
  );
}

export default App;
