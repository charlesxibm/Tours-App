import { useState } from 'react';
//import useFetchTours from './hooks/useFetchTours';
import Tour from './components/Tour';
import {tours} from './data/data';
import './App.css'

function App() {

//const { tours, loading } = useFetchTours('https://api.example.com/tours');

  const [tourList, setTourList] = useState(tours);

  const removeTour = (id: string) => {
    setTourList(tourList.filter(tour => tour.id !== id));
  };

  //if (loading) return <p>Loading...</p>;

  if (tourList.length === 0) return <p className='tour-card' style={{color: 'black'}}>NO TOURS AVAILABLE.</p>;

  return (
    <div>
      <h1 style={{color: 'Purple'}}>OUR TOURS</h1>

      {tourList.map(tour => (
        <Tour key={tour.id} {...tour} onRemove={removeTour} />
      ))}

    </div>
  );
}

export default App;