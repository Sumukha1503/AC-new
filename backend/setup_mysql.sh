#!/bin/bash

# MySQL Database Setup Script for Alumni Platform

echo "=== Alumni Platform - MySQL Database Setup ==="
echo ""
echo "This script will help you set up the MySQL database."
echo ""

# Prompt for MySQL root password
read -sp "Enter MySQL root password (press Enter if no password): " MYSQL_ROOT_PASSWORD
echo ""

# Test connection
if [ -z "$MYSQL_ROOT_PASSWORD" ]; then
    mysql -u root -e "SELECT 1;" > /dev/null 2>&1
    MYSQL_CMD="mysql -u root"
else
    mysql -u root -p"$MYSQL_ROOT_PASSWORD" -e "SELECT 1;" > /dev/null 2>&1
    MYSQL_CMD="mysql -u root -p$MYSQL_ROOT_PASSWORD"
fi

if [ $? -ne 0 ]; then
    echo "ERROR: Cannot connect to MySQL. Please check your password."
    echo ""
    echo "If you forgot your password, you can reset it with:"
    echo "  brew services stop mysql"
    echo "  mysqld --skip-grant-tables &"
    echo "  mysql -u root"
    echo "  Then run: ALTER USER 'root'@'localhost' IDENTIFIED BY 'your_new_password';"
    exit 1
fi

echo "✓ Successfully connected to MySQL"
echo ""

# Create database
echo "Creating database 'alumni_platform'..."
$MYSQL_CMD -e "CREATE DATABASE IF NOT EXISTS alumni_platform CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" 2>&1

if [ $? -eq 0 ]; then
    echo "✓ Database 'alumni_platform' created successfully"
else
    echo "✗ Failed to create database"
    exit 1
fi

# Show databases
echo ""
echo "Current databases:"
$MYSQL_CMD -e "SHOW DATABASES LIKE 'alumni%';"

echo ""
echo "=== Setup Complete ==="
echo ""
echo "Next steps:"
echo "1. Update backend/.env with your MySQL password if needed"
echo "2. Run: cd backend && python manage.py makemigrations"
echo "3. Run: python manage.py migrate"
echo "4. Run: python manage.py createsuperuser"
echo ""
