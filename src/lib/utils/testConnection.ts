// Утилиты для тестирования P2P соединения

/**
 * Проверяет поддержку WebRTC в браузере
 */
export function checkWebRTCSupport(): boolean {
	if (typeof window === 'undefined') return false;
	
	const requiredFeatures = [
		'RTCPeerConnection',
		'RTCSessionDescription',
		'RTCIceCandidate'
	];

	return requiredFeatures.every(feature => feature in window);
}

/**
 * Проверяет доступность PeerJS сервера
 */
export async function checkPeerServer(host: string, port: number, path: string): Promise<boolean> {
	try {
		const url = `http://${host}:${port}${path}/status`;
		const response = await fetch(url, { method: 'HEAD' });
		return response.ok;
	} catch {
		return false;
	}
}

/**
 * Генерирует тестовые сообщения для демонстрации
 */
export function generateTestMessages() {
	return [
		{
			text: "Привет! Добро пожаловать в P2P Messenger!",
			sender: 'peer' as const,
			timestamp: new Date(Date.now() - 1000 * 60 * 2)
		},
		{
			text: "Это тестовое сообщение демонстрирует работу чата",
			sender: 'me' as const,
			timestamp: new Date(Date.now() - 1000 * 60 * 1)
		},
		{
			text: "Сообщения шифруются end-to-end между пользователями",
			sender: 'peer' as const,
			timestamp: new Date()
		}
	];
}

/**
 * Симулирует задержку сети
 */
export function simulateNetworkDelay(ms: number = 1000): Promise<void> {
	return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Форматирует ID для отображения
 */
export function formatPeerId(id: string): string {
	if (id.length <= 12) return id;
	return `${id.slice(0, 6)}...${id.slice(-6)}`;
}