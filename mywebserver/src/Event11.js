import { useState } from "react";

function Event11() {
  const [input, setInput] = useState({
    name: "",
    age: "",
    phone: "+91",
    email: "",
    country: "",
    about: ""
  });

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Submitted Data:", input);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setInput((prevInput) => ({
      ...prevInput,
      [name]: value
    }));
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Enter Name:
        <input
          type="text"
          name="name"
          value={input.name}
          onChange={handleChange}
          required
        />
      </label>
      <br />

      <label>
        Enter Age:
        <input
          type="number"
          name="age"
          value={input.age}
          onChange={handleChange}
          required
        />
      </label>
      <br />

      <label>
        Enter Phone Number:
        <input
          type="text"
          name="phone"
          value={input.phone}
          onChange={handleChange}
        />
      </label>
      <br />

      <label>
        Enter Email:
        <input
          type="email"
          name="email"
          value={input.email}
          onChange={handleChange}
          required
        />
      </label>
      <br />

      <label>
        Enter Your Country:
        <select
          name="country"
          value={input.country}
          onChange={handleChange}
          required
        >
          <option value="">Select</option>
          <option value="India">India</option>
          <option value="USA">USA</option>
        </select>
      </label>
      <br />

      <label>
        Enter About You:
        <textarea
          name="about"
          value={input.about}
          onChange={handleChange}
        ></textarea>
      </label>
      <br />

      <input type="submit" value="Submit" />
    </form>
  );
}

export default Event11;