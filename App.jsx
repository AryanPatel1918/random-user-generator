import { useState, useEffect } from "react"
export default function App() {
    const [userData, setUserData] = useState(null)
    const [error, setError] = useState(null)

    async function fetchUserData() {
        const API_URL = "https://randomuser.me/api/?results=4"
        try {
            const res = await fetch(API_URL)
            if (!res.ok) {
                throw new Error(`HTTP error! Status: ${res.status} ${res.statusText}`)
            }
            const data = await res.json()
            setUserData(data)
        } catch (err) {
            setError(err.message)
        }
    }
    
    useEffect(() => {
        fetchUserData()
    }, [])
    
  return (
      <>
          <button onClick={fetchUserData}>Get New Profiles</button>
          {userData ? (
              <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
                  {userData.results.map((user, index) => (
                      <div key={index} style={{ border: "2px solid", boxSizing: "border-box", width: "50%", display: "flex", flexDirection: "column", alignItems: "center", padding: "10px" }}>
                          <div style={{ borderRadius: "50%", width: "100px", height: "100px", overflow: "hidden", border: "3px solid cyan" }}>
                              <img style={{ objectFit: "cover", width: "100%", height: "100%" }} src={user.picture.large} />
                          </div>
                          <div>
                              <p>Name: {user.name.first} {user.name.last}</p>
                              <p>Age & Gender: {user.dob.age}{user.gender === "female" ? "F" : "M" }</p>
                              <p>Location: {user.location.city}, {user.location.country}</p>
                              <p>Phone: {user.phone}</p>
                          </div>
                      </div>
                  ))}
              </div>
          ) : error ? (
              <h3>{error}</h3>
          ) : (
              <h3>Loading...</h3>
          )}
      </>
  )
}
