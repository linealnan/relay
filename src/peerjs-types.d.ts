// Type definitions for PeerJS
declare module 'peerjs' {
	interface PeerJSOption {
		key?: string;
		host?: string;
		port?: number;
		path?: string;
		secure?: boolean;
		config?: RTCConfiguration;
		debug?: number;
	}

	interface DataConnection {
		peer: string;
		open: boolean;
		metadata?: any;
		
		on(event: 'open', callback: () => void): void;
		on(event: 'data', callback: (data: any) => void): void;
		on(event: 'close', callback: () => void): void;
		on(event: 'error', callback: (error: any) => void): void;
		
		off(event: 'open', callback: () => void): void;
		off(event: 'data', callback: (data: any) => void): void;
		off(event: 'close', callback: () => void): void;
		off(event: 'error', callback: (error: any) => void): void;
		
		send(data: any): void;
		close(): void;
	}

	interface MediaConnection {
		peer: string;
		open: boolean;
		metadata?: any;
		
		on(event: 'stream', callback: (stream: MediaStream) => void): void;
		on(event: 'close', callback: () => void): void;
		on(event: 'error', callback: (error: any) => void): void;
		
		off(event: 'stream', callback: (stream: MediaStream) => void): void;
		off(event: 'close', callback: () => void): void;
		off(event: 'error', callback: (error: any) => void): void;
		
		close(): void;
	}

	class Peer {
		constructor(id?: string, options?: PeerJSOption);
		
		id: string;
		connections: any;
		destroyed: boolean;
		disconnected: boolean;

		on(event: 'open', callback: (id: string) => void): void;
		on(event: 'connection', callback: (connection: DataConnection) => void): void;
		on(event: 'call', callback: (mediaConnection: MediaConnection) => void): void;
		on(event: 'close', callback: () => void): void;
		on(event: 'disconnected', callback: (id: string) => void): void;
		on(event: 'error', callback: (error: any) => void): void;
		
		off(event: 'open', callback: (id: string) => void): void;
		off(event: 'connection', callback: (connection: DataConnection) => void): void;
		off(event: 'call', callback: (mediaConnection: MediaConnection) => void): void;
		off(event: 'close', callback: () => void): void;
		off(event: 'disconnected', callback: (id: string) => void): void;
		off(event: 'error', callback: (error: any) => void): void;
		
		disconnect(): void;
		reconnect(): void;
		destroy(): void;
		
		connect(peer: string, options?: any): DataConnection;
		call(peer: string, stream: MediaStream, options?: any): MediaConnection;
		
		listAllPeers(callback: (peerIds: string[]) => void): void;
	}

	export = Peer;
}