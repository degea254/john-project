function Header({
  title = "Cyber  Management",
  subtitle = "Manage your activities",
  userName = "Admin",
}) {
  const initials = userName
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="dashboard-header">
      <div className="header-title">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>

      <div className="header-user" aria-label={`Signed in as ${userName}`}>
        <span>{userName}</span>
        <div className="user-avatar" aria-hidden="true">
          {initials || "U"}
        </div>
      </div>
    </header>
  );
}

export default Header;
