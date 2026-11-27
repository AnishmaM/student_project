import { useState, useEffect } from "react";
import axios from "axios";
export default function Axios1() {
  const [user, setUser] = useState([]);
useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUser(res.data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);
 return (
    <div className="Axios1">
      {user.map((u) => (
        <div key={u.id}>
          <p>Name: {u.name}</p>
          <p>Email: {u.email}</p>
        </div>
      ))}  
    </div>
  );
}
