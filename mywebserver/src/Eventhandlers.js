import { useState } from "react";

function EventHandlers() {
  const [input, setInput] = useState({
    name: "",
    age: "",
    phone:"+91",
    email: "@gmail.com",
    country:"India",
    about:""
  });

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Current state:", input);
  } 
 function handleChange(e) {
    const { name, value } = e.target;
    setInput(prevInput => ({
      ...prevInput,
      [name]: value
    }));
  }
return (
    <form onSubmit={handleSubmit}>
      <label>Enter Name:
        <input
          type="text"
          name="name"
          value={input.name}
          onChange={handleChange}/>
</label>
      <br />
      <label>
        Enter Age:
        <input
          type="text"
          name="age"
          value={input.age}
          onChange={handleChange}/>
      </label>
       <br />
      <label>
        Enter Phone number:
        <input
          type="text"
          name="phone"
          value={input.phone}
          onChange={handleChange}/>
      </label>
 <br />
      <label>
        Enter Email:
        <input
          type="email"
          name="email"
          value={input.email}
          onChange={handleChange}
        />
 </label>
      <br />
      <label>Enter Your country:
        <select name="country" value={input.country} onChange={handleChange}>
        <option value="">Select</option>
        <option value="India">India</option>
        <option value="USA">USA</option></select></label>
        <br />
<label>Enter about you:<textarea name="about"  
        value={input.about} onChange={handleChange} ></textarea></label><br />
      <input type="submit" value="Submit" />
    </form>
  );
}

export default EventHandlers; 
