import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function RoleRedirect() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if(! localStorage.getItem('accessToken'))navigate('/auth');
    axios.get('http://127.0.0.1:5000/api/v1/auth/me',{
      headers:{
        'Authorization':`Bearer ${localStorage.getItem('accessToken')}`
      }
    }).then(res => {
      console.log(res);
      
        const role = res.data.role; 
        console.log(role);
               
        if (role === "Donor") navigate("/donor-dashboard");
        else if (role === "Receiver") navigate("/receiver-dashboard");
        else if (role === "Volunteer") navigate("/volunteer-dashboard");
        else navigate("/auth");
      })
      .catch((error) => {
        console.log(error);
        navigate("/auth")
        
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  if (loading) return <div>Loading...</div>;
  return null; 
}
