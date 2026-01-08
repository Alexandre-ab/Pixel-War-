import { useState } from 'react';

function Login({ onLogin }) {
    const [username, setUsername] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        if (username.trim()) {
            onLogin(username.trim());
        }
    };

    return (
        <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '40px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            maxWidth: '400px',
            width: '100%',
            border: '1px solid #e5e7eb'
        }}>
            <h1 style={{
                margin: '0 0 24px 0',
                fontSize: '1.8em',
                color: '#2c3e50',
                fontWeight: '600',
                textAlign: 'center'
            }}>
                Pixel War
            </h1>
            <p style={{
                fontSize: '0.95em',
                marginBottom: '24px',
                textAlign: 'center'
            }}>
                Entrez votre pseudo pour commencer
            </p>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Votre pseudo"
                    autoFocus
                    style={{
                        width: '100%',
                        marginBottom: '16px',
                        boxSizing: 'border-box',
                        color: '#1a1a1a'
                    }}
                />
                <button 
                    type="submit"
                    disabled={!username.trim()}
                    style={{
                        width: '100%',
                        opacity: !username.trim() ? 0.5 : 1,
                        cursor: !username.trim() ? 'not-allowed' : 'pointer'
                    }}
                >
                    Rejoindre
                </button>
            </form>
        </div>
    );
}

export default Login;