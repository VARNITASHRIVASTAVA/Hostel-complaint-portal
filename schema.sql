CREATE DATABASE IF NOT EXISTS hostel_portal;
USE hostel_portal;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  password_hash VARCHAR(100) NOT NULL,
  role ENUM('student','admin') NOT NULL DEFAULT 'student',
  roll_no VARCHAR(30), room_no VARCHAR(10), hostel_block VARCHAR(20), phone VARCHAR(15)
);
CREATE TABLE categories (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(50) NOT NULL);
CREATE TABLE staff (
  id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL,
  department VARCHAR(50), phone VARCHAR(15)
);
CREATE TABLE complaints (
  id INT AUTO_INCREMENT PRIMARY KEY,
  complaint_code VARCHAR(20) UNIQUE,
  user_id INT NOT NULL, category_id INT NOT NULL,
  title VARCHAR(150) NOT NULL, description TEXT NOT NULL,
  priority ENUM('Low','Medium','High') DEFAULT 'Medium',
  status ENUM('Submitted','In Progress','Resolved') DEFAULT 'Submitted',
  image_path VARCHAR(255), assigned_staff_id INT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  resolved_at TIMESTAMP NULL,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (category_id) REFERENCES categories(id),
  FOREIGN KEY (assigned_staff_id) REFERENCES staff(id)
);
CREATE TABLE complaint_updates (
  id INT AUTO_INCREMENT PRIMARY KEY, complaint_id INT NOT NULL,
  status VARCHAR(20) NOT NULL, remark VARCHAR(255), updated_by INT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (complaint_id) REFERENCES complaints(id) ON DELETE CASCADE
);
CREATE TABLE notifications (
  id INT AUTO_INCREMENT PRIMARY KEY, user_id INT NOT NULL, complaint_id INT,
  message VARCHAR(255) NOT NULL, is_read TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

INSERT INTO categories (name) VALUES ('Electricity'),('Water'),('Plumbing'),('Mess'),('Cleaning'),('Internet'),('Furniture'),('Other');
INSERT INTO staff (name, department, phone) VALUES
 ('Ramesh Kumar','Electrician','9000000001'),('Suresh Yadav','Plumber','9000000002'),
 ('Anita Devi','Housekeeping','9000000003'),('Vikas Sharma','Network','9000000004');
