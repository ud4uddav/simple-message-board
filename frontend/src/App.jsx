
import { useState } from 'react';

import './App.css';

function App() {

    // Store the user's name
    const [name, setName] = useState("");

    // Store the user's message
    const [message, setMessage] = useState("");

    // Store messages in React
    const [messages, setMessages] = useState([]);

    // Handle form submission
    function handleSubmit(event) {

        event.preventDefault();

        // Do not accept empty values
        if (!name.trim() || !message.trim()) {
            alert("Please enter your name and message.");
            return;
        }

        // Create a new message object
        const newMessage = {
            id: Date.now(),
            name: name,
            message: message
        };

        // Add the new message to the list
        setMessages([...messages, newMessage]);

        // Clear the input fields
        setName("");
        setMessage("");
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
