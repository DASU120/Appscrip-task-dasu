import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-section">
            <h3>BE THE FIRST TO KNOW</h3>
            <p>Sign up for updates from mettā muse.</p>
            <div className="subscribe-form">
              <input type="email" placeholder="Enter your e-mail..." />
              <button>SUBSCRIBE</button>
            </div>
          </div>
          <div className="footer-section">
            <h3>CONTACT US</h3>
            <p>+44 221 133 5360</p>
            <p>customercare@mettamuse.com</p>
            <h3>CURRENCY</h3>
            <div className="currency">
              <img src="https://fakestoreapi.com/img/flag-usa.png" alt="USA Flag" width="20" height="14" />
              <span>USD</span>
            </div>
            <p className="currency-note">Transactions will be completed in Euros and a currency reference is available on hover.</p>
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <div className="footer-column">
            <h4>mettā muse</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#stories">Stories</a></li>
              <li><a href="#artisans">Artisans</a></li>
              <li><a href="#boutiques">Boutiques</a></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#compliance">EU Compliances Docs</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>QUICK LINKS</h4>
            <ul>
              <li><a href="#shipping">Orders & Shipping</a></li>
              <li><a href="#seller">Join/Login as a Seller</a></li>
              <li><a href="#pricing">Payment & Pricing</a></li>
              <li><a href="#returns">Return & Refunds</a></li>
              <li><a href="#faqs">FAQs</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms & Conditions</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>FOLLOW US</h4>
            <div className="social-links">
              <a href="#instagram" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="#linkedin" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
            </div>
            <h4>mettā muse ACCEPTS</h4>
            <div className="payment-methods">
              <img src="https://fakestoreapi.com/img/payment-gpay.png" alt="Google Pay" width="30" />
              <img src="https://fakestoreapi.com/img/payment-mastercard.png" alt="Mastercard" width="30" />
              <img src="https://fakestoreapi.com/img/payment-paypal.png" alt="PayPal" width="30" />
              <img src="https://fakestoreapi.com/img/payment-amex.png" alt="American Express" width="30" />
              <img src="https://fakestoreapi.com/img/payment-applepay.png" alt="Apple Pay" width="30" />
              <img src="https://fakestoreapi.com/img/payment-dpay.png" alt="Discover" width="30" />
            </div>
          </div>
        </div>

        <div className="footer-copyright">
          <p>Copyright © 2023 mettamuse. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;