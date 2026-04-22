"use client";

import React from "react";

export default function Page() {
  return (
    <main className="page">
      <div className="container">
        {/* Logo */}
        <div className="logo">
          <svg height="48" viewBox="0 0 24 24" width="48" fill="white">
            <path d="M12 .5C5.7.5.7 5.7.7 12.2c0 5.2 3.4 9.6 8.2 11.1.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.5-1.3-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.3 1.8 1.3 1.1 2 3 1.4 3.7 1.1.1-.8.4-1.4.7-1.7-2.6-.3-5.4-1.3-5.4-5.9 0-1.3.5-2.3 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2.9-.2 1.9-.3 2.9-.3s2 .1 2.9.3c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.9 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6 4.8-1.5 8.2-5.9 8.2-11.1C23.3 5.7 18.3.5 12 .5z" />
          </svg>
        </div>

        <h1 className="title">Sign in to GitHub</h1>

        <form className="card">
          <label htmlFor="username">Username or email address</label>
          <input id="username" type="text" autoComplete="username" />

          <div className="row">
            <label htmlFor="password">Password</label>
            <a href="#">Forgot password?</a>
          </div>

          <input id="password" type="password" autoComplete="current-password" />

          <button type="submit" className="primary-btn">
            Sign in
          </button>
        </form>

        <p className="footer-text">
          New to GitHub? <a href="#">Create an account</a>
        </p>

        <div className="divider">
          <span>or</span>
        </div>

        <div className="social">
          <button type="button">Continue with Google</button>
          <button type="button">Continue with Apple</button>
        </div>

        <p className="small-link">
          <a href="#">Sign in with a passkey</a>
        </p>
      </div>

      <style jsx>{`
        .page {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #0d1117;
          padding: 16px;
          color: white;
        }

        .container {
          width: 100%;
          max-width: 340px;
        }

        .logo {
          display: flex;
          justify-content: center;
          margin-bottom: 16px;
        }

        .title {
          text-align: center;
          font-size: 22px;
          font-weight: 300;
          margin-bottom: 20px;
        }

        .card {
          background: #161b22;
          border: 1px solid #30363d;
          border-radius: 6px;
          padding: 16px;
        }

        label {
          font-size: 14px;
          display: block;
          margin-bottom: 6px;
        }

        input {
          width: 100%;
          padding: 10px;
          margin-bottom: 14px;
          border-radius: 6px;
          border: 1px solid #30363d;
          background: #0d1117;
          color: white;
          font-size: 14px;
        }

        input:focus {
          border-color: #58a6ff;
          outline: none;
        }

        .row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .row a {
          font-size: 12px;
          color: #58a6ff;
          text-decoration: none;
        }

        .primary-btn {
          width: 100%;
          padding: 10px;
          background: #238636;
          border: none;
          border-radius: 6px;
          color: white;
          font-weight: 600;
          cursor: pointer;
        }

        .primary-btn:hover {
          background: #2ea043;
        }

        .footer-text {
          text-align: center;
          margin-top: 16px;
          font-size: 13px;
          color: #8b949e;
        }

        .footer-text a {
          color: #58a6ff;
        }

        .divider {
          display: flex;
          align-items: center;
          text-align: center;
          margin: 20px 0;
          color: #8b949e;
          font-size: 12px;
        }

        .divider::before,
        .divider::after {
          content: "";
          flex: 1;
          border-bottom: 1px solid #30363d;
        }

        .divider span {
          margin: 0 10px;
        }

        .social {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .social button {
          padding: 10px;
          border-radius: 6px;
          border: 1px solid #30363d;
          background: #21262d;
          color: white;
          cursor: pointer;
        }

        .social button:hover {
          background: #30363d;
        }

        .small-link {
          text-align: center;
          margin-top: 16px;
        }

        .small-link a {
          color: #58a6ff;
          font-size: 13px;
        }

        /* 📱 Tablet */
        @media (min-width: 768px) {
          .container {
            max-width: 380px;
          }

          .title {
            font-size: 24px;
          }
        }

        /* 💻 Desktop */
        @media (min-width: 1024px) {
          .container {
            max-width: 420px;
          }
        }
      `}</style>
    </main>
  );
}