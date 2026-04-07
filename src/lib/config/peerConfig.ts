// Конфигурация PeerJS
// Можно использовать собственный сервер или публичный

export interface PeerConfig {
	host?: string;
	port?: number;
	path?: string;
	secure?: boolean;
	config?: RTCConfiguration;
	debug?: number;
}

// Публичные STUN серверы для NAT traversal
export const defaultRTCConfig: RTCConfiguration = {
	iceServers: [
		{ urls: 'stun:stun.l.google.com:19302' },
		{ urls: 'stun:global.stun.twilio.com:3478' }
	]
};

// Конфигурация по умолчанию (публичный сервер PeerJS)
export const defaultPeerConfig: PeerConfig = {
	host: '0.peerjs.com',
	port: 443,
	path: '/',
	secure: true,
	config: defaultRTCConfig,
	debug: 0
};

// Локальный сервер (если запускаете свой)
export const localPeerConfig: PeerConfig = {
	host: 'localhost',
	port: 9000,
	path: '/peerjs',
	secure: false,
	config: defaultRTCConfig,
	debug: 3
};

// Получить конфигурацию в зависимости от среды
export function getPeerConfig(): PeerConfig {
	// В продакшене используем публичный сервер
	if (import.meta.env.PROD) {
		return defaultPeerConfig;
	}
	
	// В разработке можно использовать локальный сервер, если он запущен
	return localPeerConfig;
	
	return defaultPeerConfig;
}