import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [pincode, setPincode] = useState("");
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filterText, setFilterText] = useState("");
  const [message, setMessage] = useState("");

  const handleLookup = async () => {
    if (pincode.length !== 6) {
      setError("Pincode must be 6 digits");
      return;
    }

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
      const result = await res.json();

      if (result[0].Status === "Error" || !result[0].PostOffice) {
        setError("Invalid Pincode / No Data Found");
        setData([]);
        setFiltered([]);
      } else {
        setData(result[0].PostOffice);
        setFiltered(result[0].PostOffice);
        setMessage(result[0].Message);
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
    }

    setLoading(false);
  };

  const handleFilter = (value) => {
    setFilterText(value);
    const filteredResults = data.filter((office) =>
      office.Name.toLowerCase().includes(value.toLowerCase())
    );
    setFiltered(filteredResults);
  };

  return (
    <div className="main">
      <div className="container">
        <h1 className="heading">Enter Pincode</h1>

        <div className="search-box">
          <input
            type="number"
            className="input1"
            placeholder="Enter 6-digit Pincode"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
          />
          <button className="lookup-btn" onClick={handleLookup}>
            Lookup
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        {loading && (
          <div className="loader-container">
            <div className="loader"></div>
          </div>
        )}

        {!loading && data.length > 0 && (
          <>
            <div className="info">
              <p>
                <strong>Pincode:</strong> {pincode}
              </p>
              <p>
                <strong>Message:</strong> {message}
              </p>
            </div>

            <div className="filter-box">
              <input
                type="text"
                className="input2"
                placeholder="Filter by Post Office Name"
                value={filterText}
                onChange={(e) => handleFilter(e.target.value)}
              />
            </div>

            {filtered.length === 0 ? (
              <p className="no-data">
                Couldn't find the postal data you're looking for…
              </p>
            ) : (
              <div className="grid">
                {filtered.map((office, index) => (
                  <div key={index} className="card">
                    <p><strong>Name:</strong> {office.Name}</p>
                    <p><strong>Branch Type:</strong> {office.BranchType}</p>
                    <p><strong>Delivery Status:</strong> {office.DeliveryStatus}</p>
                    <p><strong>District:</strong> {office.District}</p>
                    <p><strong>Division:</strong> {office.Division}</p>
                    <p><strong>Pincode:</strong> {office.Pincode}</p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default App;
