
from flask import Flask, jsonify, request
from flask_cors import CORS

from database import get_db_connection

app = Flask(__name__)

# Allow our React frontend to communicate with Flask
CORS(app, resources={
    r"/api/*": {"origins": "http://localhost:5173"}
})


@app.route("/")
def home():
    return "Hello! My Python backend is working."


# GET API: Retrieve all messages
@app.route("/api/messages", methods=["GET"])
def get_messages():

    connection = None
    cursor = None

    try:
        # Connect to MySQL
        connection = get_db_connection()

        # Create cursor
        cursor = connection.cursor(dictionary=True)

        # Execute SQL query
        cursor.execute("SELECT * FROM messages ORDER BY id DESC")

        # Retrieve all messages
        messages = cursor.fetchall()

        # Return messages as JSON
        return jsonify(messages), 200

    except Exception as error:
        print("Error:", error)
        return jsonify({"error": "Could not retrieve messages"}), 500

    finally:
        if cursor is not None:
            cursor.close()

        if connection is not None and connection.is_connected():
            connection.close()


# POST API: Add a new message
@app.route("/api/messages", methods=["POST"])
def add_message():

    data = request.get_json(silent=True) or {}

    # Get name and message from JSON
    name = data.get("name")
    message = data.get("message")

    # Validate the input
    if not isinstance(name, str) or not name.strip():
        return jsonify({"error": "Name is required"}), 400

    if not isinstance(message, str) or not message.strip():
        return jsonify({"error": "Message is required"}), 400

    # Connect to MySQL
    connection = None
    cursor = None

    try:
        connection = get_db_connection()

        cursor = connection.cursor()

        # Insert message into MySQL
        sql = "INSERT INTO messages (name, message) VALUES (%s, %s)"

        values = (name.strip(), message.strip())

        cursor.execute(sql, values)

        # Save changes permanently
        connection.commit()

        return jsonify({
            "message": "Message added successfully!",
            "id": cursor.lastrowid
        }), 201

    except Exception as error:
        print("Error:", error)

        if connection is not None and connection.is_connected():
            connection.rollback()

        return jsonify({"error": "Could not save message"}), 500

    finally:
        if cursor is not None:
            cursor.close()

        if connection is not None and connection.is_connected():
            connection.close()

if __name__ == "__main__":
    app.run(debug=True, port=5001)
