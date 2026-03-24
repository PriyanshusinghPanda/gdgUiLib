import React from 'react';
import './styles.css';

export const Button = ({ children, onClick, style, className = "", type = "button" }) => (
  <button type={type} className={`gdg-button ${className}`} onClick={onClick} style={style}>
    {children}
  </button>
);

export const Card = ({ title, children, emoji, className = "", style }) => (
  <div className={`gdg-card ${className}`} style={style}>
    {emoji && <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{emoji}</div>}
    {title && <h3 style={{ margin: '0 0 0.5rem 0', color: 'white' }}>{title}</h3>}
    {children}
  </div>
);

export const Navbar = ({ brand, children }) => (
  <nav className="gdg-navbar">
    <div style={{ fontWeight: 800, fontSize: '1.2rem', color: 'white' }}>{brand}</div>
    <div className="nav-links">
      {children}
    </div>
  </nav>
);

export const Input = ({ label, placeholder, value, onChange, type = "text", className = "", ...props }) => (
  <div style={{ marginBottom: '1.5rem', width: '100%' }}>
    {label && <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#94a3b8' }}>{label}</label>}
    <input 
      type={type} 
      value={value} 
      onChange={onChange} 
      placeholder={placeholder} 
      className={`gdg-input ${className}`}
      {...props}
    />
  </div>
);

export const Hero = ({ title, subtitle, children }) => (
  <section className="gdg-hero">
    <h1>{title}</h1>
    {subtitle && <p>{subtitle}</p>}
    {children}
  </section>
);

export const Badge = ({ children, className = "" }) => (
  <span className={`gdg-badge ${className}`}>
    {children}
  </span>
);

export const Container = ({ children, className = "" }) => (
  <div className={`gdg-container ${className}`}>
    {children}
  </div>
);

export const Grid = ({ children, className = "" }) => (
  <div className={`gdg-grid ${className}`}>
    {children}
  </div>
);
