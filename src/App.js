import React, { useState } from 'react';
import { BpkCode } from '@skyscanner/backpack-web/bpk-component-code';
import BpkButton from '@skyscanner/backpack-web/bpk-component-button';
import BpkText from '@skyscanner/backpack-web/bpk-component-text';



import { cssModules } from '@skyscanner/backpack-web/bpk-react-utils';

import STYLES from './App.scss';

const getClassName = cssModules(STYLES);

const App = () => {

  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);

  return (
  <div className={getClassName('App')}>
    <header className={getClassName('App__header')}>
      <div className={getClassName('App__header-inner')}>
        <BpkText tagName="h1" textStyle="xxl" className={getClassName('App__heading')}>Flight Schedule</BpkText>
      </div>
    </header>
    <main className={getClassName('App__main')}>
      <div
  style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    alignItems: 'center',
    marginTop: '50px',
    padding: '20px' ,
  }}
>
      <input
  type="text"
  placeholder="From"
  style={{
  padding: '12px',
  width: '250px',
  borderRadius: '8px',
  border: '1px solid #ccc',
  fontSize: '16px',
}}
  value={fromCity}
onChange={(e) => setFromCity(e.target.value)}
/>

<input
  type="text"
  placeholder="To"
  style={{
  padding: '12px',
  width: '250px',
  borderRadius: '8px',
  border: '1px solid #ccc',
  fontSize: '16px',
}}
  value={toCity}
onChange={(e) => setToCity(e.target.value)}
/>


<input
  type="date"
  style={{
  padding: '12px',
  width: '250px',
  borderRadius: '8px',
  border: '1px solid #ccc',
  fontSize: '16px',
}}
  value={travelDate}
onChange={(e) => setTravelDate(e.target.value)}
/>


<BpkButton
 onClick={() => {

  if (!fromCity || !toCity || !travelDate) {
    alert('Please fill all fields');
    return;
  }

  setLoading(true);
  setShowResult(false);

  setTimeout(() => {

    console.log({
      from: fromCity,
      to: toCity,
      date: travelDate,
    });

    setLoading(false);
    setShowResult(true);

  }, 2000);

}}
>
  Continue
</BpkButton>
{loading && (
  <p style={{ marginTop: '20px', fontSize: '18px' }}>
    Searching flights...
  </p>
)}

{showResult && !loading && (
  <div
  style={{
    marginTop: '30px',
    padding: '25px',
    width: '320px',
    borderRadius: '16px',
    backgroundColor: '#ffffff',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    textAlign: 'left',
  }}
>
  <h2 style={{ marginBottom: '20px', color: '#1f3b73' }}>
  ✈ Flight Found
</h2>

<p><strong>From:</strong> {fromCity}</p>

<p><strong>To:</strong> {toCity}</p>

<p><strong>Date:</strong> {travelDate}</p>

<p><strong>Airline:</strong> SkyJet Airways</p>

<p><strong>Departure:</strong> 10:30 AM</p>

<p><strong>Arrival:</strong> 1:45 PM</p>

<p><strong>Duration:</strong> 3h 15m</p>

<p
  style={{
    marginTop: '15px',
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#0071c2',
  }}
>
  ₹4999
</p>
</div>
)}
</div>
</main>
  </div>
);
};

export default App;
