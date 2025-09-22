CREATE SCHEMA IF NOT EXISTS tourApp;
USE tourApp;

CREATE TABLE IF NOT EXISTS tours (
  id INT NOT NULL ,
  name VARCHAR(150) NOT NULL,
  description VARCHAR(500) DEFAULT NULL,
  price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  capacity INT NOT NULL DEFAULT 20,
  PRIMARY KEY (id)
);



CREATE TABLE IF NOT EXISTS tour_schedules (
  id SERIAL PRIMARY KEY,
  tour_id INTEGER NOT NULL,
  schedule_time TIMESTAMP NOT NULL,
  seats_available INT not null,
  CONSTRAINT  fk_schedule_tour FOREIGN KEY (tour_id) REFERENCES tours(id) ON DELETE CASCADE
);


CREATE TABLE IF NOT EXISTS reservations (
  id INT NOT NULL ,
  tour_schedule_id INT NOT NULL,
  person_name VARCHAR(150) NOT NULL,
  seats_reserved INT NOT NULL DEFAULT 1,
  reserved_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(50) NOT NULL DEFAULT 'CONFIRMED',
  PRIMARY KEY (id),
  CONSTRAINT fk_res_schedule
    FOREIGN KEY (tour_schedule_id) REFERENCES tour_schedules(id)
    ON DELETE CASCADE ON UPDATE CASCADE
);

INSERT INTO tours (id,name,description,price,capacity) VALUES
 (1,'City Walking Tour','Recorrido a pie por los puntos históricos de la ciudad. Duración 3 horas.',25.00,20),
 (2,'Sunset Boat Cruise','Paseo en barco para ver el atardecer con bebidas incluidas. Duración 2 horas.',40.00,30),
 (3,'Jungle Adventure','Excursión guiada por la selva con canopy y caminatas. Duración 6 horas.',75.00,15);

INSERT INTO tour_schedules (id,tour_id,schedule_time,seats_available) VALUES
 (1,1,'2025-09-25 09:00:00',20),
 (2,1,'2025-09-26 14:00:00',20),
 (3,2,'2025-09-25 17:30:00',30),
 (4,3,'2025-09-27 06:00:00',15),
 (5,3,'2025-09-28 06:00:00',15);

INSERT INTO reservations (id,tour_schedule_id,person_name,seats_reserved,reserved_at,status) VALUES
 (1,1,'María Pérez',2,'2025-08-01 10:00:00','CONFIRMED');