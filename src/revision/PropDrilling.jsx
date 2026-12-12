import { createContext, useContext, useState } from "react";

const UserContext = createContext(null);

function AppDemo() {
  const [user, setUser] = useState({
    name: "Hamza",
    role: "admin",
  });

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <DashboardDemo />
    </UserContext.Provider>
  );
}

function DashboardDemo() {
  return (
    <div>
      <SideBarDemo />
      <NavbarDemo />
    </div>
  );
}

function NavbarDemo() {
  const { user, setUser } = useContext(UserContext);

  function changeUserRole() {
    setUser((previous) => ({ ...previous, role: "manager" }));
  }

  function changeName() {
    setUser((previous) => ({
      ...previous,
      name: "Ali",
    }));
  }

  return (
    <div>
      <p>
        {user.name} {user.role}
      </p>
      <button onClick={changeUserRole}>Role = Manager</button>
      <button onClick={changeName}>Name = Ali</button>
    </div>
  );
}

function SideBarDemo() {
  const { user } = useContext(UserContext);
  return (
    <div>
      <p>
        {user.name} {user.role}
      </p>
    </div>
  );
}

export default AppDemo;
