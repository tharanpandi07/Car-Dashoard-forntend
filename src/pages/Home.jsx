import LoginBox from "../components/LoginBox";
import CarList from "../components/CarList";
import Footer from "../components/Footer";
import "../styles.css";

export default function Home() {
  return (
    <div className="container">
      <div className="center">
        <LoginBox/>
      </div>

      <div className="center-text">
        <h1><center>SELF DRIVING CAR RENTAL</center></h1>
        
      </div>
      <CarList />
      <Footer/>
    </div>
    
  );
}