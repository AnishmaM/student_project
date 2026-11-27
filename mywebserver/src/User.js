
import React from "react";

function User(props) {
  return (
    <div>
      <h1>{props.name}</h1>
      <h1>{props.age}</h1>
      <h1>{props.phone}</h1>
      <h1>{props.email}</h1>
    </div>
  );
}

export default User;



// import React from "react";
// function User({name,age,phone,email}){
//     return <div>
//     <h1>{name}</h1>
//     <h1>{age}</h1>
//     <h1>{phone}</h1>
//     <h1>{email}</h1>
//     </div>
// }
// export default User;

