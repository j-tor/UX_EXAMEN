/*Cree un componente <TourCard /> que recibe en las props la información del tour y muestra nombre, descripción y un botón de “Ver disponibilidad”.
Al presionar el botón de “Ver disponibilidad” muestra los horarios disponibles, un checkbox para seleccionar el horario, y un input para que ingrese su nombre y el botón “Reservar”.
Esta acción levantará el método /tours/reserve.
Agregue CSS a su proyecto con react-bootstrap (Investigar).
Haga el contenido responsive con Container, Column, Row.
*/

import React, { useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import './TourCard.css';
import { Button, Card, Form, ListGroup, Modal } from 'react-bootstrap';

const TourCard = ({ tour }) => {
  const [showModal, setShowModal] = useState(false);
    const [selectedTime, setSelectedTime] = useState('');
    const [personName, setPersonName] = useState('');
    const [reservationStatus, setReservationStatus] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);

  const handleShowModal = () => setShowModal(true);
    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedTime('');
        setPersonName('');
        setReservationStatus(null);
        setError(null);
        setSuccessMessage(null);
    };
    const handleReserve = async () => {
        if (!selectedTime || !personName) {
            setError('Please select a time and enter your name.');
            return;
        }
        setLoading(true);
        setError(null);
        try {
            const response = await axiosInstance.put('/tours/reserve', {
                personName,
                scheduleTime: selectedTime,
                tourId: tour.id
            });
            setReservationStatus('success');
            setSuccessMessage('Reservation successful!');
        } catch (err) {
            setReservationStatus('error');
            setError(err.response?.data?.error || 'Error making reservation.');
        }
        finally {
            setLoading(false);
        }
    };
    return (
    <>
      <Card className="tour-card">
        <Card.Body>
            <Card.Title>{tour.name}</Card.Title>
            <Card.Text>{tour.description}</Card.Text>
            <Card.Text>Capacity: {tour.capacity}</Card.Text>
            <Button variant="primary" onClick={handleShowModal}>
                View Availability
            </Button>
        </Card.Body>
      </Card>
        <Modal show={showModal} onHide={handleCloseModal}>
            <Modal.Header closeButton>
                <Modal.Title>Reserve Tour: {tour.name}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {tour.scheduleTime && tour.scheduleTime.length > 0 ? (
                    <Form>
                        <Form.Group controlId="formTourTimes">
                            <Form.Label>Select a time:</Form.Label>
                            <ListGroup>
                                {tour.scheduleTime.map((time) => (
                                    <ListGroup.Item
                                        key={time}
                                        active={selectedTime === time}
                                        onClick={() => setSelectedTime(time)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        {new Date(time).toLocaleString()}
                                    </ListGroup.Item>
                                ))}
                            </ListGroup>
                        </Form.Group>
                        <Form.Group controlId="formPersonName" className="mt-3">
                            <Form.Label>Your Name:</Form.Label>
                            <Form.Control
                                type="text"
                                value={personName}
                                onChange={(e) => setPersonName(e.target.value)}
                                placeholder="Enter your name"
                            />
                        </Form.Group>
                        {error && <p className="text-danger mt-2">{error}</p>}
                        {successMessage && <p className="text-success mt-2">{successMessage}</p>}
                    </Form>
                ) : (
                    <p>No available times for this tour.</p>
                )}
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={handleCloseModal}>
                    Close
                </Button>
                <Button
                    variant="primary"
                    onClick={handleReserve}
                    disabled={loading || !selectedTime || !personName || reservationStatus === 'success'}
                >
                    {loading ? 'Reserving...' : 'Reserve'}
                </Button>
            </Modal.Footer>
        </Modal>
    </>
  );
}
export default TourCard;