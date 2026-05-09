import { useEffect, useState } from "react";
import UserCard from "./components/UserCard";
import Loader from "./components/Loader";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [countryFilter, setCountryFilter] = useState("All");

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        "https://api.freeapi.app/api/v1/public/randomusers"
      );
      const data = await res.json();
      console.log(data);
      setUsers(data.data.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const fullName = `${user.name.first} ${user.name.last}`.toLowerCase();
    const matchesSearch = fullName.includes(search.toLowerCase());
    const matchesCountry = countryFilter === "All" || user.location.country === countryFilter;
    return matchesSearch && matchesCountry;
  });

  const uniqueCountries = ["All", ...new Set(users.map(user => user.location.country))];

  return (
    <div className="container">
      <header className="app-header">
        <h1 className="title">👥 Random Users</h1>
        <p className="subtitle">Discover people from around the world</p>
      </header>

      <div className="controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-box">
          <select 
            value={countryFilter} 
            onChange={(e) => setCountryFilter(e.target.value)}
            className="country-select"
          >
            {uniqueCountries.map(country => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>
        </div>

        <button onClick={fetchUsers} className="refresh-button">
          🔄 Refresh Users
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="grid">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user, index) => (
              <UserCard key={user.id || index} user={user} />
            ))
          ) : (
            <p className="no-results">No users found matching your criteria.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
