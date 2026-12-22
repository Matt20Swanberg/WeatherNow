import { useState } from 'react'

function SearchBar({onSearch}) {

  const [inputText, setInputText] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null)

    const trimmedText = inputText.trim()

    if (trimmedText === ""){
      return setError("Please enter a city name")
    }

    onSearch(trimmedText);
    setInputText('')
  }


  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a city name..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />

      <button type="submit">Search</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default SearchBar;