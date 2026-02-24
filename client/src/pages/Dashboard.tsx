import Profile from "../components/Profile";
import type { User } from "../types/user";

interface Props {
  user: User;
  logout: () => void;
}

const Dashboard = ({ user, logout }: Props) => {
  return (
    <div className="auth-container">
      <Profile user={user} logout={logout} />
    </div>
  );
};

export default Dashboard;
