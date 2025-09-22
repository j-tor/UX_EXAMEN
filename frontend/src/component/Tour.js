//Cree un componente <Tours/> que hace una petición al endpoint “/tours” 
// y muestra la lista de tours disponibles para hacer una reservación. Use la función .map().
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import axiosInstance from '../api/axiosInstance';
import './Tour.css';

const Tour = () => {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
    const [limit, setLimit] = useState(10);
    const [offset, setOffset] = useState(0);

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const response = await axiosInstance.get('tours', {
            params: { limit, offset }
        });
        setTours(response.data);
      } catch (err) {
        setError('Error fetching tours');
      } finally {
        setLoading(false);
      }
    };
    fetchTours();
  }, [limit, offset]);

  if (loading) return <p>Loading tours...</p>;
  if (error) return <p>{error}</p>;
    if (tours.length === 0) return <p>No tours available.</p>;
    return (
    <div className="tour-list">
      <h2>Available Tours</h2>
      <ul>
        {tours.map((tour) => (
          <li key={tour.id} className="tour-item">
            <h3>
                {tour.name}
            </h3>
            <p>
                {tour.description}
            </p>
            <p>
                Capacity: {tour.capacity}
            </p>
          </li>
        ))}
      </ul>
        <div className="pagination">
            <button onClick={() => setOffset(Math.max(0, offset - limit))} disabled={offset === 0}>
                Previous
            </button>
            <button onClick={() => setOffset(offset + limit)} disabled={tours.length < limit}>  
                Next
            </button>
        </div>
    </div>
  );
}
export default Tour;