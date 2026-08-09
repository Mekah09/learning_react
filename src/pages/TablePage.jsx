import { useEffect, useState } from "react"
import "./TablePage.css"
import { NavLink } from "react-router-dom"

const TablePage = () => {
  const [user, setUser] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => response.json())
      .then(data => setUser(data));
  }, []);


  return (
    <>
      <div className='tableCon'>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>

            {user.map((users) => (
              <tr key={users.id}>
                <td>
                  <NavLink to={`/user/${users.id}`} 
                    style={({ isActive }) => ({
                      color: isActive ? "blue" : "black",
                      fontWeight: isActive ? "bold" : "normal"
                    })}
                  >
                    {users.id}

                  </NavLink>
                </td>
                <td>{users.name}</td>
                <td>{users.email}</td>
                <td>{users.address.street}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </>
  )
}

export default TablePage
