import { useState } from "react";
import axios from "axios";

export default function Signup() {
  const [data, setData] = useState({});

  const submit = async e => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/auth/signup", data);
    alert("Signup done");
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Name"
        onChange={e => setData({ ...data, name: e.target.value })} />
      <input placeholder="Email"
        onChange={e => setData({ ...data, email: e.target.value })} />
      <input type="password" placeholder="Password"
        onChange={e => setData({ ...data, password: e.target.value })} />
      <button>Signup</button>
    </form>
  );
}
