import React from 'react';
import './App.scss';
import PeriodsSlider from './components/PeriodsSlider';
import { data } from './data';

function App() {
  return (
    <div className="App">
      <PeriodsSlider data={data} />
    </div>
  );
}

export default App;
