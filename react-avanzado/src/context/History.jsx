import { useChat } from '../context/ChatContext';

export default function History() {
  const { state } = useChat();

  return (
    <div className="historial-container">
      <h3>Historial de Consultas</h3>
      {state.historial.length === 0 ? (
        <p>No hay consultas previas.</p>
      ) : (
        <ul>
          {state.historial.map((item, index) => (
            <li key={index} className="historial-item">
              <p><strong>Tú:</strong> {item.prompt}</p>
              <p><strong>DeepSeek:</strong> {item.respuesta}</p>
              <hr />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}