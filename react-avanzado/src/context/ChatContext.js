import { createContext, useReducer, useContext } from 'react';

const initialState = {
  historial: [],
  cargando: false,
  error: null
};

function chatReducer(state, action) {
  switch (action.type) {
    case 'INICIAR_CONSULTA':
      return { ...state, cargando: true, error: null };
    case 'CONSULTA_EXITOSA':
      return {
        ...state,
        cargando: false,
        historial: [...state.historial, { prompt: action.payload.prompt, respuesta: action.payload.respuesta }]
      };
    case 'ERROR_CONSULTA':
      return { ...state, cargando: false, error: action.payload };
    default:
      return state;
  }
}

const ChatContext = createContext();

export function ChatProvider({ children }) {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  return (
    <ChatContext.Provider value={{ state, dispatch }}>
      {children}
    </ChatContext.Provider>
  );
}

export const useChat = () => useContext(ChatContext);
