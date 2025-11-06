export default function App() {
  return (
    <div className="screen">
      <div className="card">
        <h1>Login to your account</h1>

        <div className="field">
          <span className="icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z"/>
            </svg>
          </span>
          <input type="text" placeholder="Username" />
        </div>

        <div className="field">
          <span className="icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17 8V7a5 5 0 0 0-10 0v1H5v12h14V8Zm-8 0V7a3 3 0 0 1 6 0v1Z"/>
            </svg>
          </span>
          <input type="password" placeholder="Password" />
        </div>

        <div className="actions">
          <button className="btn">LOG IN</button>
          <a className="forgot" href="#">Forgotten password?</a>
        </div>

        <p className="lorem">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce semper
          laoreet placerat. Nullam semper auctor justo, rutrum posuere odio.
        </p>
      </div>
    </div>
  );
}
