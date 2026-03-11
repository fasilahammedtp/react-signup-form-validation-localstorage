import { useState } from "react";

function App() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    mobile: ""
  });

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if(form.name === "" || form.email === "" || form.password === "" || form.confirmPassword === "" || form.mobile === ""){
      alert("All fields are required");
      return;
    }

    if(form.password !== form.confirmPassword){
      alert("Passwords do not match");
      return;
    }

    if(form.mobile.length !== 10){
      alert("Mobile number must be 10 digits");
      return;
    }

    localStorage.setItem("userData", JSON.stringify(form));

    alert("Signup Successful");

    setForm({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      mobile: ""
    });
  };

  return (
    <div style={{textAlign:"center", marginTop:"50px"}}>

      <h2>Signup Page</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        /><br/><br/>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        /><br/><br/>

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        /><br/><br/>

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
        /><br/><br/>

        <input
          type="number"
          name="mobile"
          placeholder="Mobile"
          value={form.mobile}
          onChange={handleChange}
        /><br/><br/>

        <button type="submit">Signup</button>

      </form>

    </div>
  );
}

export default App;