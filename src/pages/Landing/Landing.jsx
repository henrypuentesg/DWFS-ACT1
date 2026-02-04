import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import './Landing.css';

const Landing = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate("/home"), 5000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="landing-container">
      <div className="landing-content">
        <div className="book-icon">📚</div>
        <h1 className="landing-title">Bienvenido a Relatos de Papel</h1>
        <p className="landing-subtitle">Tu tienda de libros en línea</p>
        <div className="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
};

export default Landing;