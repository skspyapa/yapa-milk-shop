import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';

const Home = () => (
  <div className="page">
    <div className="hero-section animate-scale-in">
      <div className="hero-content">
        <div className="hero-text animate-fade-up delay-100">
          <h1>Welcome to Yapa Milk Shop</h1>
          <p style={{ marginTop: '0.5rem', marginBottom: '1.5rem', fontSize: '1.2rem', color: 'var(--primary-dark)', fontWeight: '600' }}>
            Fresh, pure, and nutritious milk products for your family
          </p>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--text)' }}>Premium Quality Milk</h2>
          <p style={{ color: 'var(--muted)', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem' }}>
            Experience the taste of fresh, farm-fresh milk delivered straight to your doorstep. Our milk is sourced from local dairy farms and undergoes strict quality control to ensure the highest standards.
          </p>
          <button className="cta-button animate-fade-up delay-300">Order Now</button>
        </div>
      </div>
      <div className="hero-image animate-fade-up delay-200" style={{ justifySelf: 'end' }}>
        <img src="/milk-hero.svg" alt="Fresh milk bottles" />
      </div>
    </div>
  </div>
);

const Services = () => (
  <div className="page">
    <h1 className="section-title animate-fade-up">Our Services</h1>
    <div className="card-grid">
      <div className="card animate-fade-up delay-100">
        <h3>Home Delivery</h3>
        <p>Convenient doorstep delivery of fresh milk and dairy products</p>
      </div>
      <div className="card animate-fade-up delay-200">
        <h3>Quality Assurance</h3>
        <p>Strict quality control and hygiene standards maintained</p>
      </div>
      <div className="card animate-fade-up delay-300">
        <h3>Custom Orders</h3>
        <p>Special orders for events and bulk requirements</p>
      </div>
      <div className="card animate-fade-up delay-400">
        <h3>24/7 Support</h3>
        <p>Round-the-clock customer support for all your needs</p>
      </div>
    </div>
  </div>
);

const Products = () => (
  <div className="page">
    <h1 className="section-title animate-fade-up">Our Products</h1>
    <div className="card-grid">
      <div className="card animate-fade-up delay-100">
        <h3>Fresh Milk</h3>
        <p>Pasteurized and homogenized fresh cow milk</p>
        <span className="price">₹50/L</span>
      </div>
      <div className="card animate-fade-up delay-200">
        <h3>Organic Milk</h3>
        <p>100% organic milk from grass-fed cows</p>
        <span className="price">₹70/L</span>
      </div>
      <div className="card animate-fade-up delay-300">
        <h3>Butter</h3>
        <p>Fresh homemade butter</p>
        <span className="price">₹200/500g</span>
      </div>
      <div className="card animate-fade-up delay-400">
        <h3>Cheese</h3>
        <p>Various cheese varieties</p>
        <span className="price">₹150/250g</span>
      </div>
      <div className="card animate-fade-up delay-500">
        <h3>Yogurt</h3>
        <p>Probiotic-rich yogurt</p>
        <span className="price">₹30/500g</span>
      </div>
      <div className="card animate-fade-up delay-500">
        <h3>Ghee</h3>
        <p>Pure clarified butter</p>
        <span className="price">₹400/500ml</span>
      </div>
    </div>
  </div>
);

const About = () => (
  <div className="page">
    <h1 className="section-title animate-fade-up">About Yapa Milk Shop</h1>
    <div className="about-content animate-fade-up delay-100">
      <div className="about-image">
        <img src="/farm.svg" alt="Our farm" />
      </div>
      <div className="about-text">
        <h2 className="animate-fade-up delay-200">Our Story</h2>
        <p className="animate-fade-up delay-300">Yapa Milk Shop has been serving the community with fresh, high-quality dairy products for over 20 years. We believe in providing nutritious and delicious milk products that contribute to a healthy lifestyle.</p>
        <div className="about-keypoints animate-fade-up delay-400">
          <div>
            <h3>Our Mission</h3>
            <p>Deliver fresh, pure, and nutritious dairy with highest quality standards and kindness in every drop.</p>
          </div>
          <div>
            <h3>Our Vision</h3>
            <p>Become the trusted local dairy brand of the region, inspiring healthy homes through reliable, farm-fresh goodness.</p>
          </div>
        </div>
        <div className="animate-fade-up delay-500">
          <h3>Why Choose Us?</h3>
          <ul>
            <li>Fresh from local farms</li>
            <li>Quality guaranteed</li>
            <li>Competitive pricing</li>
            <li>Reliable delivery</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

const Contact = () => (
  <div className="page">
    <h1 className="section-title animate-fade-up">Contact Us</h1>
    <div className="contact-content animate-fade-up delay-100">
      <div className="contact-info">
        <h2 className="animate-fade-up delay-200">Get in Touch</h2>
        <div className="contact-details animate-fade-up delay-300">
          <p><strong>Address:</strong> 123 Milk Street, Dairy Town, DT 12345</p>
          <p><strong>Phone:</strong> +1 (555) 123-4567</p>
          <p><strong>Email:</strong> info@yapamilkshop.com</p>
          <p><strong>Hours:</strong> Mon-Sun: 6:00 AM - 10:00 PM</p>
        </div>
      </div>
      <div className="contact-form animate-scale-in delay-200">
        <h2>Send us a Message</h2>
        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="tel" placeholder="Your Phone" />
          <textarea placeholder="Your Message" required></textarea>
          <button type="submit" className="cta-button">Send Message</button>
        </form>
      </div>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar animate-fade-up">
          <div className="nav-brand">
            <Link to="/">Yapa Milk Shop</Link>
          </div>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
        </Routes>

        <footer className="footer animate-fade-up delay-500">
          <p>&copy; 2024 Yapa Milk Shop. Inspired by natural goodness.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
