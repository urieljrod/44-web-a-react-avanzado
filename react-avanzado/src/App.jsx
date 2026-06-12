import { useState } from 'react';
import { ChatProvider } from './context/ChatContext';
import { useOllama } from './hooks/useOllama';
import History from './components/History';
import './App.css';

function ChatApp() {
  const [input, setInput] = useState('');
  const { cargando, enviarConsulta } = useOllama();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    enviarConsulta(input);
    setInput('');
  };

  return (
    <div className="app-container">
      <h2>Interfaz Ollama + DeepSeek R1</h2>
      
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="Pregúntale algo al modelo..."
          disabled={cargando}
        />
        <button type="submit" disabled={cargando}>
          {cargando ? 'Pensando...' : 'Enviar'}
        </button>
      </form>

      <History />
    </div>
  );
}

export default function App() {
  return (
    <ChatProvider>
      <ChatApp />
    </ChatProvider>
  );
}