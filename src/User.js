import React,{ useState } from "react";

function User() {
  const [submittedData, setSubmittedData] = useState(null);
function getFormData(e) {
  setSubmittedData({
    name: name,
    email: email,
    password: password,
    option: option,
    terms: terms
    });

  console.log(submittedData);
    e.preventDefault();
}
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [option, setOption] = useState("");
const [terms, setTerms] = useState(false);


  return (
    <div className="App">
       <h1> form </h1>
       <form onSubmit={getFormData}>
        <input type="text" placeholder="Enter your name" onChange={(e) => setName(e.target.value)}></input><br />
        <input type="email" placeholder="Enter your email" onChange={(e) => setEmail(e.target.value)}></input><br />
        <input type="password" placeholder="Enter your password" onChange={(e)=> setPassword(e.target.value)}></input><br />

        <select onChange={option => setOption(option.target.value)}>
           <option>select option </option>
           <option>option 1</option>
              <option>option 2</option> 
                <option>option 3</option>

        </select><br />
        <input type="checkbox" onChange={(e)=> setTerms(e.target.value)}/> I agree to the terms and conditions<br />
        <button type="submit">Submit</button>
       </form>
    </div>
  );
}




export default User;
