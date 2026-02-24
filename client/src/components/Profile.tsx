import type { User } from "../types/user";

interface Props {
  user: User;
  logout: () => void;
}

const Profile = ({ user, logout }: Props) => {
  return (
    <div>
      <img src={user.picture} alt="Profile" className="profile-img" />
      <h2 className="profile-name">Hello, {user.name}</h2>
      <p className="profile-email">{user.email}</p>
      
      <button onClick={logout} className="btn-logout">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
          <polyline points="16 17 21 12 16 7"></polyline>
          <line x1="21" y1="12" x2="9" y2="12"></line>
        </svg>
        Sign Out
      </button>
    </div>
  );
};

export default Profile;