import { useState } from 'react';
import './App.css'
import axios from 'axios';


function App() {
  const [name, setName] = useState('');
  const [color, setColor] = useState('');
  const [club, setClub] = useState('');
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const data = { name, FavoriteColor: color, FavoriteClub: club };
    console.log(data);
    axios.post('https://hostingexo.onrender.com/add', data)
      .then(response => {
        console.log('Data successfully sent to API:', response.data);
      })
      .catch(error => {
        console.error('Error sending data to API:', error);
      });
  };
    

  return (
    <>
      <div>
        <h1>Vite + React + Azure</h1>
        <form onSubmit={handleSubmit}>
          <label>
            Name:
            <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <br />
          <label>
            Favorite Color:
            <input type="text" name="color" value={color} onChange={(e) => setColor(e.target.value)} />
          </label>
          <br />
          <label>
            Favorite Club:
            <input type="text" name="club" value={club} onChange={(e) => setClub(e.target.value)} />
          </label>
          <br />
          <input type="submit" value="Submit" />
        </form>
      </div>

    </>
  )
}

export default App
