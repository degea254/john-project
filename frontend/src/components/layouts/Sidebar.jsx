import { NavLink } from "react-router";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Services", path: "/services" },
    { name: "Categories", path: "/categories" },
    { name: "Sales", path: "/sales" },
    { name: "Transactions", path: "/transactions" },
    { name: "Customers", path: "/customers" },
    { name: "Expenses", path: "/expenses" },
    { name: "Reports", path: "/reports" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <aside>
      <h2>Cyber Cafe</h2>

      <nav>
        {menuItems.map((item) => (
          <NavLink key={item.path} to={item.path} end>
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
