-- Create the database if it doesn't exist
CREATE DATABASE IF NOT EXISTS timetable_db;
USE timetable_db;

-- Create the schedules table
CREATE TABLE IF NOT EXISTS schedules (
    id INT AUTO_INCREMENT PRIMARY KEY,
    class_name VARCHAR(255) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    teacher VARCHAR(255) NOT NULL,
    day_of_week ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday') NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert completely dummy sample data
INSERT INTO schedules (class_name, subject, teacher, day_of_week, start_time, end_time)
VALUES 
('Grade 10A', 'Mathematics', 'Mr. Smith', 'Monday', '09:00:00', '10:30:00'),
('Grade 10A', 'Physics', 'Mrs. Johnson', 'Tuesday', '11:00:00', '12:30:00')
ON DUPLICATE KEY UPDATE id=id;
