import React from "react";
import { useState } from "react";
import "../styles/App.css";
import SearchBar from "./SearchBar";
import Playlist from "./Playlist";  
import SearchResults from "./SearchResults";
import { Spotify } from "../utilSpotify/Spotify";
import "../styles/App.module.css"

 
function App() {
  const [searchResults, setSearchResults] = useState([
    {
      name: "Example Track 1",
      artist: "Artist 1",
      album: "Album 1",
      id: "1"
    },
    {
      name: "Example Track 2",
      artist: "Artist 2",
      album: "Album 2",
      id: "2"
    },
    {
      name: "Example Track 3",
      artist: "Artist 3",
      album: "Album 3",
      id: "3"
    }
  ]);
  const [playlistName, setPlaylistName] = useState("Example Playlist Name");
  const [playlistTracks, setPlaylistTracks] = useState([
    {
      name: "Example Playlist Track 1",
      artist: "Artist 1",
      album: "Album 1",
      id: "7"
    },
    {
      name: "Example Playlist Track 2",
      artist: "Artist 2",
      album: "Album 2",
      id: "8"
    },
    {
      name: "Example Playlist Track 3",
      artist: "Artist 3",
      album: "Album 3",
      id: "9"
    },
  ]);

  function addTrack(track) {
    const existingTrack = playlistTracks.find(t => t.id === track.id);
    const newTrack = playlistTracks.concat(track);
    if (existingTrack) {
      console.log("Track already in playlist");
    } else {
      setPlaylistTracks(newTrack);
    }
  }

  function removeTrack(track) {
    const existingTrack = playlistTracks.filter((t => t.id !== track.id));
    setPlaylistTracks(existingTrack);
  }

  function updatePlaylistName(name) {
    setPlaylistName(name);
  }

  function savePlaylist() {
    const trackURIs = playlistTracks.map(track => track.uri);
    Spotify.savePlaylist(playlistName, trackURIs).then(() => {
      setPlaylistName("New Playlist");
      setPlaylistTracks([]);
    })
      }

  function search(term) {
    Spotify.search(term).then(searchResults => {
      console.log(term)
      setSearchResults(searchResults);
    });

    console.log(term);
  }

    return (
      <div className="App-playList">
        <header>
          <h1>
            Ja<span className="highlight">mmm</span>ing
          </h1>
        </header>
        <SearchBar onSearch={search} />
        <div className="trackListContainer">
          <div className="leftContainer">
            <SearchResults userSearchResults={searchResults} onAdd={addTrack} />
                    </div>
          <div className="rightContainer">
<Playlist
            playlistName={playlistName}
            playlistTracks={playlistTracks}
            onRemove={removeTrack}
            onNameChange={updatePlaylistName}
            onSave={savePlaylist}
          />
          </div>
        </div>
        <button className="searchBtn">Search</button>
        <button className="svSpotBtn">Save to Spotify</button>
      </div>
    );
  }

export default App;