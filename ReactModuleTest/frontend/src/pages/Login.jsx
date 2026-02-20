import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [data, setData] = useState({});

  const submit = async e => {
    e.preventDefault();
    const res = await axios.post("http://localhost:5000/api/auth/login", data);
    localStorage.setItem("token", res.data.token);
    alert("Login success");
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Email"
        onChange={e => setData({ ...data, email: e.target.value })} />
      <input type="password" placeholder="Password"
        onChange={e => setData({ ...data, password: e.target.value })} />
      <button>Login</button>
    </form>
  );
}
