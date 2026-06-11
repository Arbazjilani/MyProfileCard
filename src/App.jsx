
import ProfileCard from "./Component/ProfileCard";
import MyImage from "./assets/myPic.png";
function App() {
  return (
    <ProfileCard
      image={MyImage}
      name="Arbaz khan"
      role="Frontend Developer Trainee"
      bio="Passionate about building clean, accessible UIs. Currently learning React and Tailwind CSS."
      email="arbazkhan@gmail.com"
      phone="+91 98765 43210"
    />
  );
}

export default App;


