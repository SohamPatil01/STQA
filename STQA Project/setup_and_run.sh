#!/bin/bash

# Complete Setup and Run Script for COVID-19 Information Portal

echo "=========================================="
echo "COVID-19 Information Portal Setup"
echo "=========================================="
echo ""

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

# Step 1: Check PHP
echo "Step 1: Checking PHP installation..."
if command -v php &> /dev/null; then
    PHP_CMD="php"
    PHP_VERSION=$(php -v | head -n 1)
    echo "✅ PHP found: $PHP_VERSION"
elif [ -f "/Applications/MAMP/bin/php/php8.2.0/bin/php" ]; then
    PHP_CMD="/Applications/MAMP/bin/php/php8.2.0/bin/php"
    echo "✅ PHP found in MAMP"
elif [ -f "/Applications/XAMPP/bin/php" ]; then
    PHP_CMD="/Applications/XAMPP/bin/php"
    echo "✅ PHP found in XAMPP"
else
    echo "❌ PHP not found!"
    echo ""
    echo "Installing PHP via Homebrew..."
    if command -v brew &> /dev/null; then
        brew install php
        if command -v php &> /dev/null; then
            PHP_CMD="php"
            echo "✅ PHP installed successfully"
        else
            echo "❌ PHP installation failed. Please install manually:"
            echo "   - MAMP: https://www.mamp.info/"
            echo "   - XAMPP: https://www.apachefriends.org/"
            exit 1
        fi
    else
        echo "❌ Homebrew not found. Please install PHP manually:"
        echo "   - MAMP: https://www.mamp.info/"
        echo "   - XAMPP: https://www.apachefriends.org/"
        exit 1
    fi
fi
echo ""

# Step 2: Check MySQL
echo "Step 2: Checking MySQL..."
if command -v mysql &> /dev/null; then
    echo "✅ MySQL found"
else
    echo "❌ MySQL not found in PATH"
    echo "Please ensure MySQL is installed and running"
fi
echo ""

# Step 3: Setup Database
echo "Step 3: Setting up database..."
echo "Enter MySQL root password (press Enter if no password):"
read -sp "" MYSQL_PASS
echo ""

if [ -z "$MYSQL_PASS" ]; then
    mysql -u root -e "CREATE DATABASE IF NOT EXISTS covid19_db;" 2>/dev/null
    if [ $? -eq 0 ]; then
        mysql -u root covid19_db < database/schema.sql 2>/dev/null
        if [ $? -eq 0 ]; then
            echo "✅ Database created and tables imported successfully"
        else
            echo "⚠️  Database exists but table import failed (tables may already exist)"
        fi
    else
        echo "⚠️  Could not create database (may already exist or need password)"
        echo "   You can manually run: mysql -u root -p < database/schema.sql"
    fi
else
    mysql -u root -p"$MYSQL_PASS" -e "CREATE DATABASE IF NOT EXISTS covid19_db;" 2>/dev/null
    if [ $? -eq 0 ]; then
        mysql -u root -p"$MYSQL_PASS" covid19_db < database/schema.sql 2>/dev/null
        if [ $? -eq 0 ]; then
            echo "✅ Database created and tables imported successfully"
        else
            echo "⚠️  Database exists but table import failed (tables may already exist)"
        fi
    else
        echo "❌ Database setup failed. Please check your MySQL password"
        exit 1
    fi
fi
echo ""

# Step 4: Update config if needed
echo "Step 4: Checking configuration..."
if [ ! -z "$MYSQL_PASS" ]; then
    echo "Updating config.php with MySQL password..."
    # Note: This is a simple approach - in production, use environment variables
    echo "⚠️  Please manually update config/config.php with your MySQL password"
fi
echo "✅ Configuration check complete"
echo ""

# Step 5: Start server
echo "=========================================="
echo "Starting PHP Development Server"
echo "=========================================="
echo ""
echo "Server will be available at: http://localhost:8000"
echo "Press Ctrl+C to stop the server"
echo ""

$PHP_CMD -S localhost:8000

