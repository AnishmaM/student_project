import { useState } from "react";

function MyForm2() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  return (
    <form>
      <label>
        Enter Name:<input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
 </label>
      <br />
      <label>Enter Age:
        <input type="number" value={age}
          onChange={(e) => setAge(e.target.value)}/>
      </label>
      <br />
      <label>Enter Email:
        <input type="email" value={email}
          onChange={(e) => setEmail(e.target.value)} />
      </label>
      <br />
      <input type="submit" value="Submit" />
    </form> );}
    
export default MyForm2;
