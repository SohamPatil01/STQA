# COVID-19 Information Portal

A dynamic website for COVID-19 information built with HTML, CSS, JavaScript, PHP, and MySQL.

## Project Overview

This project is a Software Testing and Quality Assurance mini project that demonstrates:
- Dynamic web development using HTML, CSS, JavaScript, and PHP
- MySQL database integration for storing user accounts, comments, and registration details
- Regular expression validation for form inputs
- Comprehensive test cases for quality assurance

## Features

1. **Home Page**: Displays COVID-19 information and statistics
2. **User Registration**: Complete registration form with validation
3. **User Login**: Secure login system with session management
4. **Comments Section**: Users can post and view comments
5. **Form Validation**: Client-side and server-side validation using regular expressions

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: PHP 7.4+
- **Database**: MySQL 5.7+
- **Server**: Apache/Nginx with PHP support

## Project Structure

```
STQA Project/
├── index.html              # Home page
├── register.html           # Registration page
├── login.html              # Login page
├── comments.html           # Comments page
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   └── script.js          # JavaScript validation and interactivity
├── php/
│   ├── register.php       # Registration handler
│   ├── login.php          # Login handler
│   ├── comments.php       # Comment submission handler
│   └── get_comments.php   # Fetch comments API
├── config/
│   └── config.php         # Database configuration
├── database/
│   └── schema.sql         # Database schema
└── test_cases/
    └── regular_expression_test_cases.md  # Test cases document
```

## Installation & Setup

### Prerequisites

- PHP 7.4 or higher
- MySQL 5.7 or higher
- Apache/Nginx web server
- Web browser

### Step 1: Database Setup

1. Open MySQL command line or phpMyAdmin
2. Import the database schema:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
   Or execute the SQL file in phpMyAdmin

### Step 2: Configure Database Connection

Edit `config/config.php` and update the database credentials:

```php
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', 'your_password');
define('DB_NAME', 'covid19_db');
```

### Step 3: Deploy Files

1. Copy all project files to your web server directory:
   - For XAMPP: `C:\xampp\htdocs\covid19_portal\`
   - For WAMP: `C:\wamp64\www\covid19_portal\`
   - For Linux: `/var/www/html/covid19_portal/`

2. Ensure proper file permissions (Linux/Mac):
   ```bash
   chmod -R 755 /var/www/html/covid19_portal
   ```

### Step 4: Access the Website

Open your web browser and navigate to:
```
http://localhost/covid19_portal/
```

## Database Schema

### Tables

1. **users**: Stores user account information
   - id, username, email, password, full_name, phone, created_at

2. **comments**: Stores user comments
   - id, user_id, username, comment_text, created_at

3. **registration_details**: Stores additional registration information
   - id, user_id, age, address, city, state, country, health_status, vaccination_status, created_at

## Regular Expression Validation

The project uses the following regex patterns for validation:

1. **Username**: `/^[a-zA-Z0-9_]{3,20}$/`
2. **Email**: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
3. **Password**: `/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/`
4. **Full Name**: `/^[a-zA-Z\s]{2,50}$/`
5. **Phone**: `/^(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/`
6. **Comment**: `/^.{10,500}$/`

## Testing

Comprehensive test cases are documented in `test_cases/regular_expression_test_cases.md`. The document includes:

- 90+ test cases covering all validation patterns
- Positive and negative test scenarios
- Expected results for each test case

## Usage

1. **Registration**: 
   - Navigate to Register page
   - Fill in all required fields
   - Submit the form (validated client-side and server-side)

2. **Login**:
   - Use registered username/email and password
   - Session is created upon successful login

3. **Comments**:
   - Enter username and comment (10-500 characters)
   - View all comments on the same page

## Security Features

- Password hashing using PHP `password_hash()`
- SQL injection prevention using prepared statements
- XSS protection with HTML escaping
- Session management for user authentication
- Input validation on both client and server side

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Email verification
- Password reset functionality
- Admin panel
- User profile management
- Comment moderation
- Search functionality

## License

This project is created for educational purposes as part of Software Testing and Quality Assurance coursework.

## Author

Created for STQA Mini Project

## Contact

For questions or issues, please refer to the project documentation.

