
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [users,setUsers]=useState([]);

  useEffect(()=>{
    fetch('http://localhost:5000/users')
    .then(res=>res.json())
    .then(data=>setUsers(data));
  },[])

  const handleAddUser=event=>{
      event.preventDefault();
      const form=event.target;
      const name=form.name.value;
      const email=form.email.value;
      const user={name,email}
      console.log(user);

      fetch('http://localhost:5000/users',{
        method:'POST',
        headers:{
          'content-type':'application/json'
        },
        body:JSON.stringify(user)
      })
      .then(res=>res.json())
      .then(data=>{
        console.log(data);
        const newUsers=[...users,data];
        setUsers(newUsers);
        form.reset();
      })
    }

  return (

    <>
      <h1>Users Management</h1>
      <h3>Numbers of Users:{users.length}</h3>

      <form onSubmit={handleAddUser}>
        <input type='text' name='name' placeholder='name' id=''/>
        <br/>
         <input type='email' name='email' placeholder='email' id=''/>
        <br/>
         <input type='submit' value='Add User' id=''/>
        <br/>
      </form>

      <div>
        {
          users.map(user=><p>Name:{user.name}<br></br>
          Email:{user.email}
          </p>)
        }
      </div>
      
    
    </>
  )
}

export default App
