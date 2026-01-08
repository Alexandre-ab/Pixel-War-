import {useState} from 'react';

function Chat({messages, onSend}) {
    const [input, setInput] = useState('');
    const handleChange = (event) => {
        setInput(event.target.value);
    };
    const handleSubmit = (event) => {
        event.preventDefault();
        onSend(input);
        setInput('');
    };
    return <form onSubmit={handleSubmit}>
        <ul>
            {messages.map((message, index) => {
                if(!message) return null;
                return (
                <li key={index}>
                {typeof message === 'string' ? message : `${message.username || 'Anonyme'}: ${message.message || ''}`}
              </li>
            );
            })}
        </ul>
        <input type="text" value={input} onChange={handleChange} />
        <button type="submit">Send</button>
    </form>;
}

export default Chat;