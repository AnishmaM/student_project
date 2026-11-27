import User from "./User"; 

function Prob() {
  const UserData = {
    name: "Anishma",
    age: 23,
    phone: "9876543223",
    email: "bala123@gmail.com",
  };

  return (
    <div>
      <h1>Hello world</h1>
      <User
        name={UserData.name}
        age={UserData.age}
        phone={UserData.phone}
        email={UserData.email}
      />
    </div>
  );
}

export default Prob;

