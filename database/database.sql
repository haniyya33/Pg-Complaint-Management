CREATE TABLE complaints (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    room TEXT NOT NULL,
    contact TEXT NOT NULL,
    category TEXT NOT NULL,
    priority TEXT NOT NULL,
    description TEXT NOT NULL,
    status TEXT NOT NULL
);

INSERT INTO complaints
(name, room, contact, category, priority, description, status)
VALUES
('Rahul', 'A101', '9876543210', 'Water', 'High',
 'Water leakage in bathroom', 'Pending');

UPDATE complaints
SET status = 'Resolved',
    priority = 'Low'
WHERE id = 1;

DELETE FROM complaints
WHERE id = 1;