import React from "react";
import { useState } from "react";
import "../styles/SearchBar.css";	

function SearchBar(props) {
  const [term, setTerm] = useState("");
  
  function passTerm() {    
    props.onSearch(term);
  }

  function handleTermChange(event) {
    setTerm(event.target.value);
  }

  return (
    <div className="SearchBar">
      <input type="text" placeholder="Search for a song..." value={term} onChange={handleTermChange} />
      <button className="searchBtn" onClick={passTerm}>Search</button>
    </div>
  );
}

export default SearchBar;
