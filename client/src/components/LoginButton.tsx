import { GoogleLogin } from "@react-oauth/google";
import { googleLogin } from "../services/AuthService";

interface Props {
  setUser: any;
}

const LoginButton = ({ setUser }: Props) => {

  const handleSuccess = async (credentialResponse: any) => {
    try {
      const user = await googleLogin(credentialResponse.credential);
      setUser(user);
    } catch (error) {
      console.error("Login failed:", error);
      alert("Login failed! Please see console for details. Is the backend running?");
    }
  };

  return <GoogleLogin onSuccess={handleSuccess} />;
};

export default LoginButton;