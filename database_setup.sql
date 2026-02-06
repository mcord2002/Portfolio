-- Portfolio Database Setup Script
-- Run this in MySQL Workbench or MySQL command line

-- Create database
CREATE DATABASE IF NOT EXISTS portfolio_db;

-- Use the database
USE portfolio_db;

-- Show success message
SELECT 'Database portfolio_db created successfully!' AS Status;

-- After running this script:
-- 1. Start the backend (it will create tables automatically)
-- 2. Register admin account via API
-- 3. Start the frontend
-- 4. Login to admin panel

-- Optional: Create a test admin (Run this AFTER backend has created tables)
-- Note: Password should be hashed in production!
/*
INSERT INTO admin (name, email, password, bio, skills, linkedin, github, whatsapp, created_at, updated_at) 
VALUES (
    'Menuwan Kalhara',
    'menuwankalhara3@gmail.com',
    'admin123',  -- Change this password!
    'Passionate web developer focused on building clean, responsive and creative websites. I love turning ideas into real digital products.',
    'React, MERN, Java, Spring Boot, MySQL, UI/UX',
    'mcode2002',
    'mcode2002',
    '0743179688',
    NOW(),
    NOW()
);
*/

-- Optional: Add sample service
/*
INSERT INTO services (title, description, icon, active, created_at, updated_at)
VALUES 
    ('Website Development', 'Custom websites built with modern technologies', '🌍', true, NOW(), NOW()),
    ('Admin Panels', 'Easy-to-use admin dashboards for content management', '🧩', true, NOW(), NOW()),
    ('E-commerce Sites', 'Full-featured online stores with payment integration', '🛒', true, NOW(), NOW()),
    ('Student Projects', 'Academic projects and assignments support', '🎓', true, NOW(), NOW());
*/

-- Check tables (Run this after backend creates tables)
-- SHOW TABLES;
