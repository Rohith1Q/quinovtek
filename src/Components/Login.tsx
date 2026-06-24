import { useState, useContext } from "react";
import UserContext from "../Context/UserContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("");
  const { setData } = useContext(UserContext);
  const handleSubmit = (e: any) => {
    e.preventDefault();
    setData({email, password});
  };
  return (
    <div>
      <h2>Login</h2>
      <input
        type="text"
        placeholder="email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="password"
        onChange={(e) => setpassword(e.target.value)}
      />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default Login;
