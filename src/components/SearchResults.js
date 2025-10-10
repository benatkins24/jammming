import React from "react";
import "../styles/SearchResults.css";
import "../styles/SearchResults.module.css"
import Tracklist from "./Tracklist";

function SearchResults(props) {
  return (
    <div className="SearchResults">
           <Tracklist userSearchResults={props.userSearchResults} isRemoval={false} onAdd={props.onAdd} />
    </div>
  );
}

export default SearchResults;
