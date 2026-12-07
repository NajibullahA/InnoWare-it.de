import React from 'react';
import { Link } from 'react-router-dom';

export function Container({ children, className = '' }) {
  return <div className={`site-container ${className}`}>{children}</div>;
}

export function Section({ children, className = '', ...props }) {
  return <section className={`site-section ${className}`} {...props}>{children}</section>;
}

export function Heading({ children, className = '' }) {
  return <h2 className={`section-heading ${className}`}>{children}</h2>;
}

export function Card({ children, className = '' }) {
  return <div className={`site-card ${className}`}>{children}</div>;
}

export function ButtonLink({ children, to, secondary = false, className = '' }) {
  return <Link to={to} className={`site-button ${secondary ? 'site-button-outline' : 'site-button-primary'} ${className}`}>{children}</Link>;
}
