import React from 'react';
import AnimalCard from './Component/AnimalCard';
import animals from './data';

function App() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      <h1 style={{ width: '100%', textAlign: 'center' }}>Animal Cards - PropTypes Demo</h1>
      {animals.map((animal, index) => (
        <AnimalCard
          key={index}
          name={animal.name}
          scientificName={animal.scientificName}
          size={animal.size}
          diet={animal.diet}
          additional={animal.additional}
        />
      ))}
    </div>
  );
}
export default App;
