import React from "react";
import burgerImg from "../assets/burger.jpeg";
import pizzaImg from "../assets/pizza.jpeg";

export default function InfoSection() {
  return (
    <section className="info-section">
      <div className="info-content">
        <h1>Better food for<br />more people</h1>
        <p>
          For over a decade, we’ve enabled our customers to discover new tastes,
          delivered right to their doorstep
        </p>

        <div className="stats">
          <div className="stat">
            <h2>3,00,000+</h2>
            <p>restaurants</p>
          </div>
          <div className="stat">
            <h2>800+</h2>
            <p>cities</p>
          </div>
          <div className="stat">
            <h2>3 billion+</h2>
            <p>orders delivered</p>
          </div>
        </div>
      </div>

      <img src={burgerImg} alt="Burger" className="food-img burger" />
      <img src={pizzaImg} alt="Pizza" className="food-img pizza" />

      <style>{`
        .info-section {
          position: relative;
          background: #fafafa;
          text-align: center;
          padding: 100px 20px;
          overflow: hidden;
        }
        .info-content {
          max-width: 800px;
          margin: 0 auto;
        }
        .info-content h1 {
          font-size: 42px;
          font-weight: 700;
          color: #b22222; /* dark red */
          margin-bottom: 20px;
        }
        .info-content p {
          font-size: 18px;
          color: #333;
          margin-bottom: 40px;
        }
        .stats {
          display: flex;
          justify-content: center;
          gap: 60px;
          flex-wrap: wrap;
        }
        .stat h2 {
          font-size: 28px;
          color: #000;
          margin-bottom: 8px;
        }
        .stat p {
          font-size: 16px;
          color: #555;
        }
        /* Floating food images */
        .food-img {
          position: absolute;
          width: 120px;
        }
        .burger {
          top: 20%;
          left: 10%;
        }
        .pizza {
          top: 20%;
          right: 10%;
        }
        
        @media (max-width: 768px) {
          .info-content h1 {
            font-size: 30px;
          }
          .stats {
            gap: 30px;
          }
          .food-img {
            width: 80px;
          }
        }
      `}</style>
    </section>
  );
}