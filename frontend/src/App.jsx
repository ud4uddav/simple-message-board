
import { useState, useEffect } from 'react';

import './App.css';

function App() {

    // Store the user's name
    const [name, setName] = useState("");

    // Store the user's message
    const [message, setMessage] = useState("");

    // Store messages in React
    const [messages, setMessages] = useState([]);

    // Retrieve messages from Flask when the page loads
useEffect(() => {

    fetch("http://localhost:5001/api/messages")
        .then(response => response.json())
        .then(data => {
            setMessages(data);
        })
        .catch(error => {
            console.error("Error fetching messages:", error);
        });

}, []);

    // Handle form submission
async function handleSubmit(event) {

    // Prevent page refresh
    event.preventDefault();

    // Validate input
    if (!name.trim() || !message.trim()) {
        alert("Please enter your name and message.");
        return;
    }

    try {

        // Send message to Flask backend
        const response = await fetch(
            "http://localhost:5001/api/messages",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: name,
                    message: message
                })
            }
        );

        // Check whether the request succeeded
        if (!response.ok) {
            throw new Error("Failed to save message");
        }

        // Get response from Flask
        const data = await response.json();

        console.log(data);

        // Retrieve updated messages from Flask
        const messagesResponse = await fetch(
            "http://localhost:5001/api/messages"
        );

        const updatedMessages = await messagesResponse.json();

        // Update React state
        setMessages(updatedMessages);

        // Clear input fields
        setName("");
        setMessage("");

    } catch (error) {

        console.error("Error:", error);

        alert("Could not save your message. Please try again.");

    }
}
    return (
        <div className="container">

            <h1>Simple Message Board</h1>

            <p>Share a message with everyone.</p>

            <form onSubmit={handleSubmit}>

                <label>Your name</label>

                <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                />

                <label>Your message</label>

                <textarea
                    placeholder="Write something..."
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                />

                <button type="submit">
                    Add Message
                </button>

            </form>

            <h2>Messages</h2>

            {messages.map((item) => (

                <div className="message-card" key={item.id}>

                    <h3>{item.name}</h3>

                    <p>{item.message}</p>

                </div>

            ))}

        </div>
    );
}

export default App;

