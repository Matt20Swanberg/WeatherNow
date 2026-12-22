import './App.css'
import SearchBar from "./components/SearchBar";

function App() {

  const handleSearch = (inputText) => {
    console.log(inputText)
  }

  return (
    <div className="app">
      <h1>WeatherNow</h1>
      <p>Your personal weather dashboard.</p>

      <SearchBar onSearch={handleSearch}/>
    </div>
  );
}

export default App;