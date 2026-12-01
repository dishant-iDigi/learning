import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import Header from './components/Header/Header'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/LocalStorage'
import { authContext } from './context/AuthProvider'
// localStorage.clear();
const App = () => {

  // useEffect (()=>{
  //   setLocalStorage();
  //   getLocalStorage();
  // },[])

  const [userData, setUserData] = useContext(authContext);
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState();


  useEffect(() => {
    const rawUser = localStorage.getItem("loggedInUserData");
    if (rawUser) {
      const parsedUser = JSON.parse(rawUser);
      setUser(parsedUser.role);
      setLoggedInUserData(parsedUser.data);
    }
  }, []);

  const handleLogin = (email, pass) => {

    if (userData) {
      const employee = userData.employees.find((e) => email == e.email && pass == e.password);

      if (email === "admin@e.com" && pass === "123") {
        const adminData = { id: 1, firstName: "Admin", email: "admin@e.com" };
        setUser("admin");
        setLoggedInUserData(adminData);
        localStorage.setItem("loggedInUserData", JSON.stringify({ role: "admin", data: adminData }));
      } else if (employee) {
        setUser("employee");
        setLoggedInUserData(employee);
        localStorage.setItem("loggedInUserData", JSON.stringify({ role: "employee", data: employee }));
      } else {
        alert("User Not Found");
      }
    }
  }

  // Inside App component, before return:
  const currentEmployee =
  user === "employee" && loggedInUserData? userData.employees.find((e) => e.email === loggedInUserData.email):loggedInUserData;
  return (
    <div>
      <>
        {!user && <Login handleLogin={handleLogin} />}
        {user === "admin" && <AdminDashboard data={loggedInUserData} changeUser={setUser} />}
        {user === "employee" && <EmployeeDashboard data={currentEmployee} changeUser={setUser} />}

      </>
      {/* <EmployeeDashboard/> */}
      {/* <AdminDashboard/> */}
    </div>
  )
}

export default App
