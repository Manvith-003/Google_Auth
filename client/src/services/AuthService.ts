import axios from "axios";

export const googleLogin = async (token: string) => {
  const res = await axios.post(
    `${import.meta.env.VITE_API_URL}/auth/google`,
    { token }
  );

  return res.data;
};