import { useState, useEffect, useRef, useCallback } from 'react';

function useWebSocket(url) {
  // États pour stocker les données
  const [pixels, setPixels] = useState({});
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  
  // Référence pour garder la connexion WebSocket
  const wsRef = useRef(null);
  
  // useEffect pour établir la connexion
  useEffect(() => {
    // Créer la connexion WebSocket
    const ws = new WebSocket(url);
    wsRef.current = ws;
    
    // Événement : Connexion ouverte
    ws.onopen = () => {
      console.log('WebSocket connecté !');
      setIsConnected(true);
    };
    
    // Événement : Message reçu
    ws.onmessage = (event) => {
      const { action, data } = JSON.parse(event.data);
      
      // Gérer les différents types de messages
      switch (action) {
        case 'init':
          // Initialisation : recevoir tous les pixels existants
          setPixels(data);
          break;
          
        case 'draw':
          // Nouveau pixel dessiné
          setPixels(prev => ({
            ...prev,
            [data.id]: data
          }));
          break;
          
        case 'erase':
          // Pixel effacé
          setPixels(prev => {
            const newPixels = { ...prev };
            delete newPixels[data.id];
            return newPixels;
          });
          break;
          
          case 'chat':
            // Nouveau message de chat reçu des AUTRES clients
            console.log('Nouveau message de chat:', data);
            setMessages(prev => [...prev, data]); // ← Utiliser data directement, pas recréer l'objet
            break;
          
        case 'users':
          // Liste des utilisateurs mise à jour
          setUsers(data);
          break;
          
        default:
          console.log('Action inconnue:', action);
      }
    };
    
    // Événement : Erreur
    ws.onerror = (error) => {
      console.error('Erreur WebSocket:', error);
    };
    
    // Événement : Connexion fermée
    ws.onclose = () => {
      console.log('WebSocket déconnecté');
      setIsConnected(false);
    };
    
    // Cleanup : fermer la connexion quand le composant est démonté
    return () => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.close();
      }
    };
  }, [url]); // Se reconnecte si l'URL change
  
  // Fonction pour envoyer un message (useCallback pour éviter les re-renders)
  const sendMessage = useCallback((action, data) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ action, data }));
    } else {
      console.error('WebSocket non connecté');
    }
  }, []);
  
  // Fonctions spécifiques pour chaque action
  const sendDraw = useCallback((x, y, color) => {
    const id = `${x},${y}`;
    sendMessage('draw', { id, x, y, color });
  }, [sendMessage]);
  
  const sendErase = useCallback((x, y) => {
    const id = `${x},${y}`;
    sendMessage('erase', { id });
  }, [sendMessage]);
  
  const sendChat = useCallback((message, username) => {
    // Afficher immédiatement dans votre propre chat
     setMessages(prev => [...prev, { 
         username: username, 
         message: message 
     }]);
    
    // Envoyer aux autres clients
    sendMessage('chat', { message, username });
}, [sendMessage]);
  
  const sendLogin = useCallback((username) => {
    sendMessage('login', { username });
}, [sendMessage]);

  // Retourner tout ce dont les composants auront besoin
  return {
    // États
    pixels,
    messages,
    users,
    isConnected,
    
    // Fonctions
    sendDraw,
    sendErase,
    sendChat,
    sendLogin,
    sendMessage // Pour les actions personnalisées
  };
}

export default useWebSocket;