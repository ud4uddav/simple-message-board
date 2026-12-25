
import os
import mysql.connector
from dotenv import load_dotenv

# Load environment variables from .env
load_dotenv()


# Create a function to connect to MySQL
def get_db_connection():

    connection = mysql.connector.connect(
        host=os.getenv("DB_HOST"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME")
    )

    return connection


if __name__ == "__main__":

    connection = None
    cursor = None

    try:
        # Connect Python to MySQL
        connection = get_db_connection()

        print("Successfully connected to MySQL!")

        # Create a cursor
        cursor = connection.cursor(dictionary=True)

        # Execute SQL query
        cursor.execute("SELECT * FROM messages")

        # Retrieve all messages
        messages = cursor.fetchall()

        # Display messages
        for message in messages:
            print(message)

    except mysql.connector.Error as error:
        print("Database error:", error)

    finally:
        # Close cursor and connection
        if cursor is not None:
            cursor.close()

        if connection is not None and connection.is_connected():
            connection.close()
            print("Database connection closed.")
