import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {

  const navigate = useNavigate()

  const getUser = async () => { 
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/login/success`, {
        withCredentials: true,
      });
      console.log("response",response)
    } catch {
      navigate("*")
    }
  };
  useEffect(() => {
    getUser();
  }, []);
  return (
    <>
      <div style={{ textAlign: "center" }}>
        <h1>Dashboard</h1>
      </div>
    </>
  );
};

export default Dashboard;
