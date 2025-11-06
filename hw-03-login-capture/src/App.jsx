export default function App() {
  return (
    <div className="screen">
      <div className="panel">
        <div className="logo">CAPTURELIFE<span className="dot">.</span></div>

        <div className="stack">
          <input className="input" type="email" placeholder="muris10@hotmail.com" />
          <input className="input" type="password" placeholder="••••••••" />
        </div>

        <div className="row">
          <label className="remember">
            <input type="checkbox" /> <span>remember me</span>
          </label>
          <a className="forgot" href="#">forgot your password</a>
        </div>

        <button className="login">Log In</button>

        <div className="or">Or sign up with your social accounts</div>

        <div className="social">
          <button className="sbtn fb">
            <span className="sicon">f</span>
            <span>Sign Up with Facebook</span>
          </button>
          <button className="sbtn gg">
            <span className="sicon">g+</span>
            <span>Sign Up with Google</span>
          </button>
        </div>
      </div>
    </div>
  );
}
