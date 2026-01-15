#!/bin/bash

echo "=== MySQL User Setup for Alumni Platform ==="
echo ""
echo "This script will create a new MySQL user for the alumni platform."
echo ""

# Try to connect as root and create a new user
echo "Attempting to create MySQL user 'alumni_user' with password 'alumini123'..."
echo ""

mysql -u root <<EOF
CREATE USER IF NOT EXISTS 'alumni_user'@'localhost' IDENTIFIED BY 'alumini123';
GRANT ALL PRIVILEGES ON alumni_platform.* TO 'alumni_user'@'localhost';
FLUSH PRIVILEGES;
SELECT User, Host FROM mysql.user WHERE User='alumni_user';
EOF

if [ $? -eq 0 ]; then
    echo ""
    echo "✓ Successfully created MySQL user 'alumni_user'"
    echo ""
    echo "Please update your backend/.env file with:"
    echo "DATABASE_USER=alumni_user"
    echo "DATABASE_PASSWORD=alumini123"
else
    echo ""
    echo "✗ Failed to create user. You may need to enter the MySQL root password."
    echo ""
    echo "Please run this command manually:"
    echo "mysql -u root -p"
    echo ""
    echo "Then execute these SQL commands:"
    echo "CREATE USER IF NOT EXISTS 'alumni_user'@'localhost' IDENTIFIED BY 'alumini123';"
    echo "GRANT ALL PRIVILEGES ON alumni_platform.* TO 'alumni_user'@'localhost';"
    echo "FLUSH PRIVILEGES;"
fi
