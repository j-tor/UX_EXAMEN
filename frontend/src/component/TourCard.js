/*Cree un componente <TourCard /> que recibe en las props la información del tour y muestra nombre, descripción y un botón de “Ver disponibilidad”.
Al presionar el botón de “Ver disponibilidad” muestra los horarios disponibles, un checkbox para seleccionar el horario, y un input para que ingrese su nombre y el botón “Reservar”.
Esta acción levantará el método /tours/reserve.
Agregue CSS a su proyecto con react-bootstrap (Investigar).

*/

import React, { useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import './TourCard.css';

const TourCard = ({ tour }) => {
    const [showAvailability, setShowAvailability] = useState(false);
    const [availability, setAvailability] = useState([]);
    const [selectedTime, setSelectedTime] = useState('');
    const [personName, setPersonName] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const fetchAvailability = async () => {
        try {
            const response = await axiosInstance.get('/tours/availability', {
                params: { tourId: tour.id }
            });
            setAvailability(response.data);
            setShowAvailability(true);
        } catch (err) {
            setError('Error fetching availability');
        }
    };
    const handleReserve = async () => {
        if (!selectedTime || !personName) {
            setError('Please select a time and enter your name');
            return;
        }
        try {
            const response = await axiosInstance.put('/tours/reserve', {
                personName,
                scheduleTime: selectedTime,
                tourId: tour.id
            });
            setMessage('Tour reserved successfully!');
            setError('');
            setShowAvailability(false);
        } catch (err) {
            setError('Error reserving tour');
            setMessage('');
        }
    };
    return (
        <div className="tour-card">
            <h3>{tour.name}</h3>
            <p>{tour.description}</p>
            <button onClick={fetchAvailability}>Ver disponibilidad</button>
            {showAvailability && (
                <div className="availability-section">
                    <h4>Available Times</h4>
                    {availability.length === 0 ? (
                        <p>No available times.</p>
                    ) : (
                        <ul>
                            {availability.map((slot) => (
                                <li key={slot.scheduleTime}>
                                    <label>
                                        <input
                                            type="radio"
                                            name="scheduleTime"
                                            value={slot.scheduleTime}
                                            onChange={(e) => setSelectedTime(e.target.value)}
                                        />
                                        {new Date(slot.scheduleTime).toLocaleString()}
                                    </label>
                                </li>
                            ))}
                        </ul>
                    )}
                    <input
                        type="text"
                        placeholder="Your Name"
                        value={personName}
                        onChange={(e) => setPersonName(e.target.value)}
                    /> 
                    <button onClick={handleReserve}>Reservar</button>
                </div>
            )}
            {message && <p className="success-message">{message}</p>}
            {error && <p className="error-message">{error}</p>}
        </div>
    );
}
export default TourCard;
