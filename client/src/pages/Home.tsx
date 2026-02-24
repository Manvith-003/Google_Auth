import LoginButton from "../components/LoginButton";

interface Props {
  setUser: any;
}

const Home = ({ setUser }: Props) => {
  return (
    <div className="auth-container">
      <div className="logo-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
      </div>
      <h1 className="auth-title">Welcome Back</h1>
      <p className="auth-subtitle">Log in to view your dashboard</p>
      <div className="google-btn-wrapper">
        <LoginButton setUser={setUser} />
      </div>
    </div>
  );
};

export default Home;