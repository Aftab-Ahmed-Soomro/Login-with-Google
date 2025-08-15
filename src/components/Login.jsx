import "./login.css";

const Login = () => {

  const loginwithgoogle = () => {
     window.open(`${import.meta.env.VITE_API_BASE_URL}/auth/google/callback`,`_self`)
  }
  return (
    <>
      <div className="login-page">
        <h1 style={{ textAlign: "center" }}>Login</h1>
        <div className="form">
          <form className="login-form">
            <input type="text" name="" placeholder="username" />
            <input type="password" name="" placeholder="password" />
            <button>Login</button>
            <p className="message">Not Registered ? <a href="#">Create an account</a></p>
          </form>
          <button onClick={loginwithgoogle} className="login-with-google-btn">
            Sign In With Google
          </button>
        </div>
      </div>
    </>
  );
};

export default Login;
