import { useEffect, useState, createContext } from "react";
import axios from "axios";
import { API_URL } from "../utils/env";

// Create context
export const userDataContext = createContext();

function Usercontext({ children }) {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

 

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `${API_URL}/api/currentuser`,
          { withCredentials: true }
        );

        setUser(res.data);
        localStorage.setItem("user", JSON.stringify(res.data));
      } catch (error) {
        setUser(null);
        localStorage.removeItem("user");
      } finally {
        setLoading(false);
      }
    };

    
      fetchUser();
  
  }, []);

 



  return (
    <userDataContext.Provider value={{ user, setUser, loading}}>
      {children}
    </userDataContext.Provider>
  );
}

export default Usercontext;
