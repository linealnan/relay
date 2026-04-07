import Peer from 'peerjs';
import { connectionStore, type ConnectionStatus } from '$lib/stores/connectionStore';
import { getPeerConfig } from '$lib/config/peerConfig';

class PeerService {
	private peer: any = null;
	private conn: any = null;

	// Инициализация Peer соединения
	initializePeer(): Promise<string> {
		return new Promise((resolve, reject) => {
			try {
				const config = getPeerConfig();
				this.peer = new Peer(undefined, config);

				this.peer.on('open', (id: string) => {
					connectionStore.setPeerId(id);
					connectionStore.setStatus('connected');
					resolve(id);
				});

				this.peer.on('connection', (connection: any) => {
					this.handleIncomingConnection(connection);
				});

				this.peer.on('error', (error: any) => {
					console.error('Peer error:', error);
					connectionStore.setError(error.toString());
					reject(error);
				});

			} catch (error) {
				connectionStore.setError('Failed to initialize peer connection');
				reject(error);
			}
		});
	}

	// Подключение к другому пиру
	async connectToPeer(peerId: string): Promise<void> {
		if (!this.peer) {
			throw new Error('Peer not initialized');
		}

		connectionStore.setStatus('connecting');
		connectionStore.setRemotePeerId(peerId);

		try {
			this.conn = this.peer.connect(peerId);

			this.conn.on('open', () => {
				connectionStore.setStatus('connected');
				this.setupConnectionHandlers();
			});

			this.conn.on('error', (error: any) => {
				console.error('Connection error:', error);
				connectionStore.setError(error.toString());
			});

		} catch (error) {
			connectionStore.setError('Failed to connect to peer');
			throw error;
		}
	}

	// Обработка входящего соединения
	private handleIncomingConnection(connection: any): void {
		this.conn = connection;
		connectionStore.setStatus('connected');
		connectionStore.setRemotePeerId(connection.peer);

		this.setupConnectionHandlers();
	}

	// Настройка обработчиков для соединения
	private setupConnectionHandlers(): void {
		if (!this.conn) return;

		this.conn.on('data', (data: any) => {
			if (data.type === 'message') {
				connectionStore.addMessage({
					text: data.text,
					sender: 'peer',
					timestamp: new Date()
				});
			}
		});

		this.conn.on('close', () => {
			this.handleDisconnection();
		});

		this.conn.on('error', (error: any) => {
			console.error('Connection error:', error);
			connectionStore.setError(error.toString());
		});
	}

	// Отправка сообщения
	sendMessage(text: string): void {
		if (!this.conn) {
			throw new Error('No active connection');
		}

		const messageData = {
			type: 'message',
			text: text.trim(),
			timestamp: new Date().toISOString()
		};

		this.conn.send(messageData);

		// Добавляем сообщение в локальное хранилище
		connectionStore.addMessage({
			text: text.trim(),
			sender: 'me',
			timestamp: new Date()
		});
	}

	// Отключение
	disconnect(): void {
		if (this.conn) {
			this.conn.close();
			this.conn = null;
		}
		
		this.handleDisconnection();
	}

	// Обработка отключения
	private handleDisconnection(): void {
		connectionStore.setStatus('disconnected');
		connectionStore.setRemotePeerId('');
	}

	// Очистка ресурсов
	destroy(): void {
		this.disconnect();
		
		if (this.peer) {
			this.peer.destroy();
			this.peer = null;
		}
		
		connectionStore.reset();
	}

	// Получение текущего состояния
	getConnectionStatus(): ConnectionStatus {
		let status: ConnectionStatus = 'disconnected';
		connectionStore.subscribe((state: any) => {
			status = state.status;
		})();
		return status;
	}
}

// Экспортируем singleton экземпляр
export const peerService = new PeerService();