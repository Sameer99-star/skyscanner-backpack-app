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
  const [sortOrder, setSortOrder] = useState('default');
  const [noFlights, setNoFlights] = useState(false);
  const [showCheapOnly, setShowCheapOnly] = useState(false);
  const [showFastOnly, setShowFastOnly] = useState(false);
  const flights = [
  {
    airline: 'SkyJet Airways',
    departure: '10:30 AM',
    arrival: '1:45 PM',
    duration: '3h 15m',
    price: '₹4999',
    seats: 4 ,
    status: 'On Time',
  },

  {
    airline: 'Air India',
    departure: '2:00 PM',
    arrival: '5:30 PM',
    duration: '3h 30m',
    price: '₹6200',
    seats: 2 ,
    status: 'Delayed'
  },

  {
    airline: 'IndiGo',
    departure: '6:15 PM',
    arrival: '9:00 PM',
    duration: '2h 45m',
    price: '₹5400',
    seats: 7 ,
    status: 'Boarding'
  },
];

 const sortedFlights = [...flights]

 .filter((flight) => {

  if (showCheapOnly) {

    const price =
      parseInt(flight.price.replace('₹', ''));

    if (price > 5500) {
      return false;
    }
  }

  if (showFastOnly) {

    const parts = flight.duration.split(' ');

    const hours = parseInt(parts[0]);

    const minutes = parseInt(parts[1]);

    const totalMinutes =
      hours * 60 + minutes;

    if (totalMinutes > 210) {
      return false;
    }
  }

  return true;
})

.sort((a, b) => {

  if (sortOrder === 'lowToHigh') {
    return parseInt(a.price.replace('₹', '')) -
           parseInt(b.price.replace('₹', ''));
  }

  if (sortOrder === 'highToLow') {
    return parseInt(b.price.replace('₹', '')) -
           parseInt(a.price.replace('₹', ''));
  }

  if (sortOrder === 'fastest' || showFastOnly) {

  const getMinutes = (duration) => {

    const parts = duration.split(' ');

    const hours = parseInt(parts[0]);

    const minutes = parseInt(parts[1]);

    return hours * 60 + minutes;

  };

  return (
    getMinutes(a.duration) -
    getMinutes(b.duration)
  );

}

  return 0;
});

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

<select
  value={sortOrder}
  onChange={(e) => setSortOrder(e.target.value)}
  style={{
    padding: '10px',
    width: '250px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '16px',
  }}
>
  <option value="default">
    Sort Flights
  </option>

  <option value="lowToHigh">
    Price: Low to High
  </option>

  <option value="highToLow">
    Price: High to Low
  </option>

  <option value="fastest">
  Fastest First
</option>

</select>

<label
  style={{
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontWeight: 'bold',
  }}
>
  <input
    type="checkbox"
    checked={showCheapOnly}
    onChange={() =>
      setShowCheapOnly(!showCheapOnly)
    }
  />

  Show only cheap flights
</label>


<label
  style={{
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontWeight: 'bold',
  }}
>
  <input
    type="checkbox"
    checked={showFastOnly}
    onChange={() =>
      setShowFastOnly(!showFastOnly)
    }
  />

  Show only fast flights
</label>

<BpkButton
  disabled={!fromCity || !toCity || !travelDate}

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

if (
  fromCity.toLowerCase() === 'abc' ||
  toCity.toLowerCase() === 'xyz'
) {
  setNoFlights(true);
  setShowResult(false);
} else {
  setNoFlights(false);
  setShowResult(true);
}

  }, 2000);

}}
>
  Continue
</BpkButton>
<BpkButton
  onClick={() => {
    setFromCity('');
    setToCity('');
    setTravelDate('');
    setShowResult(false);
    setNoFlights(false);
    setSortOrder('default');
  }}

  style={{
    marginTop: '10px',
    backgroundColor: '#cccccc',
    color: '#000',
  }}
>
  Reset Search
</BpkButton>
{loading && (
  <p style={{ marginTop: '20px', fontSize: '18px' }}>
    Searching flights...
  </p>
)}

{noFlights && (
  <div
    style={{
      marginTop: '30px',
      padding: '20px',
      backgroundColor: '#fff3f3',
      borderRadius: '12px',
      color: '#cc0000',
      fontWeight: 'bold',
    }}
  >
    No flights available for this route.
  </div>
)}

{showCheapOnly && sortedFlights.length === 0 && (
  <div
    style={{
      marginTop: '30px',
      padding: '20px',
      backgroundColor: '#fff3f3',
      borderRadius: '12px',
      color: '#cc0000',
      fontWeight: 'bold',
    }}
  >
    No cheap flights available.
  </div>
)}

{showResult && !loading && (
 <>

<div
  style={{
    fontWeight: 'bold',
    fontSize: '18px',
    marginBottom: '10px',
    color: '#1f3b73',
  }}
>
  {sortedFlights.length} flights found
</div>



  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      marginTop: '30px',
    }}
  >
    {sortedFlights.map((flight, index) => (
      <div
  key={index}

  onMouseEnter={(e) => {
    e.currentTarget.style.transform = 'translateY(-8px)';
    e.currentTarget.style.boxShadow =
      '0 12px 24px rgba(0,0,0,0.22)';
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = 'translateY(0px)';
    e.currentTarget.style.boxShadow =
      '0 8px 20px rgba(0,0,0,0.18)';
  }}
  style={{
            position: 'relative',
            padding: '25px',
            width: '320px',
            borderRadius: '16px',
            backgroundColor:
             flight.price === '₹4999'
             ? '#e8f5e9'
             : '#ffffff',
            boxShadow: '0 8px 20px rgba(0,0,0,0.18)',
            textAlign: 'left',
            cursor: 'pointer',
            transition: '0.3s ease',
            transform: 'translateY(0px)',
         }}
      >

        {flight.price === '₹4999' && (
  <div
    style={{
      position: 'absolute',
      top: '-10px',
      right: '-10px',
      backgroundColor: '#ff9800',
      color: '#fff',
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 'bold',
    }}
  >
    BEST DEAL
  </div>
)}

        <h2 style={{ marginBottom: '20px', color: '#1f3b73' }}>
         ✈ Flight Found
         </h2>

{flight.price === '₹4999' && (
  <p
    style={{
      color: '#2e7d32',
      fontWeight: 'bold',
      marginBottom: '10px',
    }}
  >
    ⭐ Cheapest Flight
  </p>
)}

        <p><strong>From:</strong> {fromCity}</p>

        <p><strong>To:</strong> {toCity}</p>

        <p><strong>Date:</strong> {travelDate}</p>

        <p>
       <strong>Airline:</strong>{' '}
       {flight.airline === 'SkyJet Airways' && '🛫'}
       {flight.airline === 'Air India' && '🇮🇳'}
       {flight.airline === 'IndiGo' && '🔵'}
       {' '}
       {flight.airline}
       </p>

        <p><strong>Departure:</strong> {flight.departure}</p>

        <p><strong>Arrival:</strong> {flight.arrival}</p>

        <p><strong>Duration:</strong> {flight.duration}</p>

        <p
  style={{
    display: 'inline-block',
    padding: '6px 12px',
    borderRadius: '20px',
    backgroundColor:
      flight.status === 'On Time'
        ? '#d4edda'
        : flight.status === 'Delayed'
        ? '#f8d7da'
        : '#fff3cd',
    color:
      flight.status === 'On Time'
        ? '#155724'
        : flight.status === 'Delayed'
        ? '#721c24'
        : '#856404',
    fontWeight: 'bold',
    fontSize: '14px',
  }}
>
  {flight.status}
</p>

        <p style={{ color: 'red', fontWeight: 'bold' }}>
           Only {flight.seats} seats left
        </p>

        <p
          style={{
            marginTop: '15px',
            fontSize: '20px',
            fontWeight: 'bold',
            color: '#0071c2',
          }}
        >
          {flight.price}
        </p>

        <BpkButton
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = 'scale(1.05)';
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = 'scale(1)';
  }}
  style={{
    transition: '0.3s ease',
  }}
  onClick={() =>
    alert(`Booked ${flight.airline} successfully!`)
  }
>
  Book Now
</BpkButton>
      </div>
    ))}
  </div>
  </>
)}
</div>
</main>
  </div>
);
};

export default App;
