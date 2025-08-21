import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="cols">
          <div className="col">
            <h3 className="col__title">Company</h3>
            <ul className="links">
              <li><a href="#">About us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Minis</a></li>
              <li><a href="#">Membership</a></li>
            </ul>
          </div>

          <div className="col">
            <h3 className="col__title">Contact us</h3>
            <ul className="links">
              <li><a href="#">Help and support</a></li>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Rate us</a></li>
              <li><a href="#">Feedback</a></li>
            </ul>
          </div>

          <div className="col">
            <h3 className="col__title">Legal</h3>
            <ul className="links">
              <li><a href="#">Terms and Conditions</a></li>
              <li><a href="#">Cookie Policy</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Data Security</a></li>
              <li><a href="#">Wallet Security</a></li>
            </ul>
          </div>
        </div>
      </div>


      <div className="copyright">
        <p>© {new Date().getFullYear()} YourCompany. All rights reserved.</p>
      </div>

      <style>{`
        .footer { 
          background: #0f0f10;
          color: #cfcfcf;
          margin-top: 64px;
          border-top: 1px solid rgba(255,255,255,0.15);
        }
        .footer__inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 40px 20px 48px;
        }
        .cols {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 28px;
        }
        .col {
          position: relative;
          padding-right: 20px;
        }
        .col:not(:last-child)::after {
          content: "";
          position: absolute;
          top: 6px;
          right: 0;
          width: 1px;
          height: calc(100% - 12px);
          background: rgba(255,255,255,0.1);
        }
        .col__title {
          color: #fff;
          font-size: 20px;
          font-weight: 800;
          margin-bottom: 14px;
        }
        .links {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .links li {
          margin: 10px 0;
        }
        .links a {
          text-decoration: none;
          color: #c9c9c9;
          transition: color .2s;
        }
        .links a:hover {
          color: #fff;
        }

        .copyright {
          text-align: center;
          padding: 16px 0;
          border-top: 1px solid rgba(255,255,255,0.1);
          font-size: 14px;
          color: #aaa;
        }
        @media (max-width: 768px) {
          .cols {
            grid-template-columns: 1fr;
          }
          .col::after {
            display: none;
          }
        }
      `}</style>
    </footer>
  );
}