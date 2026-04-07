<script lang="ts">
	import { connectionStore } from '../stores/connectionStore';
	import { peerService } from '../services/peerService';

	$: peerId = $connectionStore.peerId;
	$: remotePeerId = $connectionStore.remotePeerId;
	$: status = $connectionStore.status;

	let inputPeerId = '';
	function handleConnect() {
		if (inputPeerId.trim()) {
			peerService.connectToPeer(inputPeerId.trim());
		}
	}

	function handleDisconnect() {
		peerService.disconnect();
	}

	function copyToClipboard(text: string) {
		navigator.clipboard.writeText(text).then(() => {
			alert('ID скопирован в буфер обмена');
		}).catch(err => {
			console.error('Ошибка копирования:', err);
		});
	}
</script>

<div class="peer-info">
	<h3>Ваш ID:</h3>
	<div class="peer-id-container">
		<code class="peer-id">{peerId || 'Загрузка...'}</code>
		{#if peerId}
			<button 
				on:click={() => copyToClipboard(peerId)}
				class="copy-btn"
				title="Скопировать ID"
			>
				📋
			</button>
		{/if}
	</div>

	<div class="connect-form">
		<h3>Подключиться к:</h3>
		<input 
			bind:value={inputPeerId}
			placeholder="Введите ID собеседника"
			class="peer-input"
			disabled={status === 'connected'}
		/>
		<button 
			on:click={handleConnect}
			disabled={!inputPeerId.trim() || status === 'connected'}
			class="connect-btn"
		>
			Подключиться
		</button>
		
		{#if status === 'connected'}
			<button on:click={handleDisconnect} class="disconnect-btn">
				Отключиться
			</button>
		{/if}

		{#if remotePeerId}
			<div class="connected-peer">
				<small>Подключен к: {remotePeerId}</small>
			</div>
		{/if}
	</div>
</div>

<style>
	.peer-info h3 {
		color: white;
		margin-bottom: 10px;
		font-size: 16px;
	}

	.peer-id-container {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 20px;
	}

	.peer-id {
		background: rgba(255, 255, 255, 0.2);
		color: white;
		padding: 10px;
		border-radius: 8px;
		flex: 1;
		font-family: monospace;
		font-size: 12px;
		word-break: break-all;
	}

	.copy-btn {
		background: rgba(255, 255, 255, 0.2);
		border: none;
		border-radius: 8px;
		padding: 8px;
		cursor: pointer;
		transition: background 0.2s;
	}

	.copy-btn:hover {
		background: rgba(255, 255, 255, 0.3);
	}

	.connect-form {
		margin-top: 20px;
	}

	.peer-input {
		width: 100%;
		padding: 12px;
		border: none;
		border-radius: 8px;
		background: rgba(255, 255, 255, 0.9);
		margin-bottom: 10px;
		font-size: 14px;
	}

	.connect-btn, .disconnect-btn {
		width: 100%;
		padding: 12px;
		border: none;
		border-radius: 8px;
		font-weight: 600;
		cursor: pointer;
		transition: background 0.2s;
		margin-bottom: 10px;
	}

	.connect-btn {
		background: #667eea;
		color: white;
	}

	.connect-btn:hover:not(:disabled) {
		background: #5a67d8;
	}

	.disconnect-btn {
		background: #e53e3e;
		color: white;
	}

	.disconnect-btn:hover {
		background: #c53030;
	}

	.connect-btn:disabled {
		background: #cbd5e0;
		cursor: not-allowed;
	}

	.connected-peer {
		margin-top: 10px;
		padding: 10px;
		background: rgba(255, 255, 255, 0.1);
		border-radius: 8px;
		text-align: center;
	}

	.connected-peer small {
		color: white;
		font-size: 12px;
	}
</style>