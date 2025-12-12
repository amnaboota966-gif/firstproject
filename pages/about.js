import React, { useEffect, useState } from "react";

const About = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  // Simulated async function with async/await
  const fetchTeamData = async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { name: "Faizan Boota", role: "CEO & Founder", img: "/about2.jpg" },
          { name: "Mark Smith", role: "CTO", img: "/about.jpg" },
          { name: "Sara Williams", role: "Marketing Head", img: "/about1.jpg" },
        ]);
      }, 2000); // 2 seconds delay
    });
  };

  useEffect(() => {
    const getTeam = async () => {
      try {
        const data = await fetchTeamData();
        setTeam(data);
      } catch (error) {
        console.error("Error fetching team data:", error);
      } finally {
        setLoading(false);
      }
    };

    getTeam();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-light py-5 text-center">
        <div className="container">
          <h1 className="display-4">About Us</h1>
          <p className="lead">
            We are passionate about delivering the best products and services to our customers.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="text-center mb-4">Meet Our Team</h2>
          {loading ? (
            <p className="text-center">Loading team...</p>
          ) : (
            <div className="row">
              {team.map((member, index) => (
                <div className="col-md-4 mb-3" key={index}>
                  <div className="card h-100 text-center w-60 mx-auto">
                    <img
                      src={member.img}
                      className="card-img-top w-100"
                      alt={member.name}
                    />
                    <div className="card-body">
                      <h5 className="card-title">{member.name}</h5>
                      <p className="card-text">{member.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default About;
