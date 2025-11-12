#!/bin/bash

# Database Password Setup Script

echo "=========================================="
echo "MySQL Database Password Setup"
echo "=========================================="
echo ""

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

echo "This script will help you configure the MySQL password in config.php"
echo ""

# Test connection without password
echo "Testing MySQL connection without password..."
mysql -u root -e "SELECT 1;" 2>/dev/null
if [ $? -eq 0 ]; then
    echo "✅ MySQL connection works without password"
    echo "No password needed in config.php"
    MYSQL_PASS=""
else
    echo "⚠️  MySQL requires a password"
    echo ""
    read -sp "Enter your MySQL root password: " MYSQL_PASS
    echo ""
    echo ""
    
    # Test the password
    mysql -u root -p"$MYSQL_PASS" -e "SELECT 1;" 2>/dev/null
    if [ $? -eq 0 ]; then
        echo "✅ Password is correct!"
        
        # Update config.php
        if [ -f "config/config.php" ]; then
            # Escape special characters for sed
            ESCAPED_PASS=$(echo "$MYSQL_PASS" | sed 's/[[\.*^$()+?{|]/\\&/g')
            
            # Update the password in config.php
            if [[ "$OSTYPE" == "darwin"* ]]; then
                # macOS
                sed -i '' "s/define('DB_PASS', '.*');/define('DB_PASS', '$ESCAPED_PASS');/" config/config.php
            else
                # Linux
                sed -i "s/define('DB_PASS', '.*');/define('DB_PASS', '$ESCAPED_PASS');/" config/config.php
            fi
            
            echo "✅ Updated config/config.php with your MySQL password"
        else
            echo "❌ config/config.php not found"
        fi
    else
        echo "❌ Password is incorrect. Please try again."
        exit 1
    fi
fi

echo ""
echo "Setting up database..."
if [ -z "$MYSQL_PASS" ]; then
    mysql -u root -e "CREATE DATABASE IF NOT EXISTS covid19_db;" 2>/dev/null
    mysql -u root covid19_db < database/schema.sql 2>/dev/null
else
    mysql -u root -p"$MYSQL_PASS" -e "CREATE DATABASE IF NOT EXISTS covid19_db;" 2>/dev/null
    mysql -u root -p"$MYSQL_PASS" covid19_db < database/schema.sql 2>/dev/null
fi

if [ $? -eq 0 ]; then
    echo "✅ Database setup complete!"
    echo ""
    echo "You can now use the registration page!"
else
    echo "⚠️  Database setup had issues, but config is updated"
    echo "You may need to manually run: mysql -u root -p < database/schema.sql"
fi

echo ""
echo "=========================================="

