import React, { useState } from "react";
import "./Country.css";

const Country = ({ country, handleVisitedCountries, handleVisitedFlag }) => {
  const [visited, setVisited] = useState(false);
  const handleVisited = () => {
    setVisited(visited ? false : true);
    handleVisitedCountries(country)
  };
  return (
    <div className={`country ${visited && "country-visited"}`}>
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <h3>Name: {country.name.common}</h3>
      <p>Population: {country.population.population}</p>
      <p>
        Area: {country.area.area}{" "}
        {country.area.area > 300000 ? "Big Country" : "Small Country"}
      </p>
      <button className="button" onClick={handleVisited}>
        {visited ? "Visited" : "Not Visited"}
      </button>
      <button className="button" onClick={()=>{
        handleVisitedFlag(country.flags.flags.png)
      }}>Add Visited Flag</button>
    </div>
  );
};

export default Country;

/**
 * 1. Inline CSS (Style Object)
 * 2.
 */
