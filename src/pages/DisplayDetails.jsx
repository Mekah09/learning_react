import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

const DisplayDetails = () => {
  const { id } = useParams();
  const [user, setUser] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => response.json())
      .then(data => setUser(data));
  }, [id]);

  const findUser = user.find((e) => e.id === Number(id));


  return (
    <>
      <Link to="/"
        style={{ textDecoration: "none", color: "black", fontWeight: "bold" }}
      >⬅ previous </Link>
      <h1>Showing Data that belong to ID {id}</h1>
      <p>Name: {findUser?.name}</p>
      <p>Username: {findUser?.username}</p>
      <p>Email: {findUser?.email}</p>
      <p>
        Address:{findUser?.address.street}, 
        {findUser?.address.suite}, 
        {findUser?.address.city},  
        {findUser?.address.zipcode}, 
        {findUser?.address.geo.lat}, 
        {findUser?.address.geo.lng}, 
      </p>
      <p>Phone: {findUser?.phone}</p>
      <p>Website: {findUser?.website}</p>
      <p>Company name: {findUser?.company.name}</p>
      <p>Company catch pharse: {findUser?.company.catchPhrase}</p>
      <p>Company bs: {findUser?.company.bs}</p>

      {/* {findUser?.name} */}
    </>
  )
}

export default DisplayDetails