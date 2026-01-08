import {useState} from 'react';

function Chat({messages, onSend, username}) {
    const [input, setInput] = useState('');
    const handleChange = (event) => {
        setInput(event.target.value);
    };
    const handleSubmit = (event) => {
        event.preventDefault();
        onSend(input, username);
        setInput('');
    };
    return (
        <div>
            <label style={{ 
                display: 'block',
                marginBottom: '12px',
                fontSize: '0.9em',
                fontWeight: '500',
                color: '#374151'
            }}>
                Chat en direct
            </label>
            <div style={{
                backgroundColor: '#fafafa',
                borderRadius: '8px',
                padding: '15px',
                marginBottom: '15px',
                maxHeight: '200px',
                overflowY: 'auto',
                border: '1px solid #e5e7eb'
            }}>
                {messages.length === 0 ? (
                    <p style={{ 
                        color: '#9ca3af', 
                        fontSize: '0.85em',
                        margin: 0,
                        textAlign: 'center'
                    }}>
                        Aucun message pour le moment...
                    </p>
                ) : (
                    <ul style={{ 
                        listStyle: 'none', 
                        padding: 0, 
                        margin: 0 
                    }}>
                        {messages.map((message, index) => {
                            if(!message) return null;
                            return (
                                <li key={index} style={{
                                    padding: '8px 12px',
                                    marginBottom: '8px',
                                    backgroundColor: 'white',
                                    borderRadius: '6px',
                                    fontSize: '0.85em',
                                    color: '#1f2937',
                                    border: '1px solid #e5e7eb'
                                }}>
                                    {typeof message === 'string' ? message : (
                                        <>
                                            <strong style={{ color: '#2c3e50' }}>
                                                {message.username || 'Anonyme'}
                                            </strong>
                                            {': '}
                                            {message.message || ''}
                                        </>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>
            <form onSubmit={handleSubmit} style={{
                display: 'flex',
                gap: '10px'
            }}>
                <input 
                    type="text" 
                    value={input} 
                    onChange={handleChange}
                    placeholder="Écrivez votre message..."
                    style={{
                        flex: 1,
                        minWidth: 0,
                        color: '#1a1a1a'
                    }}
                />
                <button type="submit">Envoyer</button>
            </form>
        </div>
    );
}

export default Chat;