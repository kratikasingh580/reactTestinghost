import React from "react";
import Footer from "./components/Footer";
import InfoSection from "./Components/InfoSection";
import LoginPage from "./Components/LoginPage";
import SignupPage from "./Components/SignupPage";
import ProfilePage from "./Components/ProfilePage";

function App() {
  return (
    <div>
      <ProfilePage />
      <LoginPage />
      <SignupPage />
      <InfoSection />
      <Footer />
    </div>
  );
}

export default App;