import { writable } from 'svelte/store';

// Типы для состояния соединения
export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'error';

export interface Message {
	text: string;
	sender: 'me' | 'peer';
	timestamp: Date;
}

interface ConnectionState {
	peerId: string;
	remotePeerId: string;
	status: ConnectionStatus;
	messages: Message[];
	error: string | null;
}

// Начальное состояние
const initialState: ConnectionState = {
	peerId: '',
	remotePeerId: '',
	status: 'disconnected',
	messages: [],
	error: null
};

// Создаем store
function createConnectionStore() {
	const { subscribe, set, update } = writable<ConnectionState>(initialState);

	return {
		subscribe,
		
		// Действия для обновления состояния
		setPeerId: (peerId: string) => 
			update(state => ({ ...state, peerId })),
		
		setRemotePeerId: (remotePeerId: string) =>
			update(state => ({ ...state, remotePeerId })),
		
		setStatus: (status: ConnectionStatus) =>
			update(state => ({ ...state, status, error: status === 'error' ? state.error : null })),
		
		setError: (error: string) =>
			update(state => ({ ...state, error, status: 'error' })),
		
		addMessage: (message: Message) =>
			update(state => ({ 
				...state, 
				messages: [...state.messages, message] 
			})),
		
		clearMessages: () =>
			update(state => ({ ...state, messages: [] })),
		
		reset: () => set(initialState)
	};
}

export const connectionStore = createConnectionStore();