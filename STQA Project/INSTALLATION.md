# Installation Guide - COVID-19 Information Portal

## Quick Start Guide

### Step 1: Install Prerequisites

1. **Install XAMPP/WAMP/MAMP** (includes Apache, MySQL, PHP)
   - Download from: https://www.apachefriends.org/ (XAMPP)
   - Or use WAMP: https://www.wampserver.com/
   - Or use MAMP: https://www.mamp.info/

2. **Start Services**
   - Start Apache
   - Start MySQL

### Step 2: Setup Database

1. Open phpMyAdmin: `http://localhost/phpmyadmin`

2. Create Database:
   - Click "New" in the left sidebar
   - Database name: `covid19_db`
   - Collation: `utf8mb4_general_ci`
   - Click "Create"

3. Import Schema:
   - Select `covid19_db` database
   - Click "Import" tab
   - Choose file: `database/schema.sql`
   - Click "Go"

   **OR** use command line:
   ```bash
   mysql -u root -p covid19_db < database/schema.sql
   ```

### Step 3: Configure Database Connection

1. Open `config/config.php`

2. Update database credentials:
   ```php
   define('DB_HOST', 'localhost');
   define('DB_USER', 'root');        // Your MySQL username
   define('DB_PASS', '');            // Your MySQL password (empty for XAMPP default)
   define('DB_NAME', 'covid19_db');
   ```

### Step 4: Deploy Project Files

**For XAMPP (Windows):**
```
Copy project folder to: C:\xampp\htdocs\covid19_portal\
```

**For XAMPP (Mac/Linux):**
```
Copy project folder to: /Applications/XAMPP/htdocs/covid19_portal/
```

**For WAMP (Windows):**
```
Copy project folder to: C:\wamp64\www\covid19_portal\
```

**For Linux (Apache):**
```
Copy project folder to: /var/www/html/covid19_portal/
sudo chown -R www-data:www-data /var/www/html/covid19_portal/
sudo chmod -R 755 /var/www/html/covid19_portal/
```

### Step 5: Access the Website

Open your web browser and navigate to:
```
http://localhost/covid19_portal/
```

## Testing the Installation

1. **Test Home Page**
   - Navigate to: `http://localhost/covid19_portal/index.html`
   - Should display COVID-19 information

2. **Test Registration**
   - Click "Register"
   - Fill in the form with valid data
   - Submit and verify success message

3. **Test Login**
   - Use registered credentials
   - Verify successful login

4. **Test Comments**
   - Post a comment
   - Verify it appears in the comments section

## Troubleshooting

### Database Connection Error
- Verify MySQL is running
- Check database credentials in `config/config.php`
- Ensure database `covid19_db` exists

### 404 Errors
- Verify file paths are correct
- Check Apache is running
- Verify project files are in correct directory

### PHP Errors
- Check PHP version (requires 7.4+)
- Enable error reporting in `config/config.php`:
  ```php
  error_reporting(E_ALL);
  ini_set('display_errors', 1);
  ```

### Permission Errors (Linux/Mac)
- Run: `sudo chmod -R 755 /path/to/project`
- Ensure Apache user has read permissions

## Default MySQL Credentials

- **XAMPP**: Username: `root`, Password: `` (empty)
- **WAMP**: Username: `root`, Password: `` (empty)
- **MAMP**: Username: `root`, Password: `root`

## Next Steps

1. Review `README.md` for project overview
2. Check `test_cases/regular_expression_test_cases.md` for testing
3. Customize the website as needed

## Support

For issues or questions, refer to:
- Project README.md
- Test cases documentation
- PHP/MySQL error logs

