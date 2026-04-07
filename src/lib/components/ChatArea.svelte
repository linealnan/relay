<script lang="ts">
	import { connectionStore } from '../stores/connectionStore';
	import { peerService } from '../services/peerService';

	$: messages = $connectionStore.messages;
	$: status = $connectionStore.status;

	let currentMessage = '';

	function sendMessage() {
		if (!currentMessage.trim() || status !== 'connected') return;

		try {
			peerService.sendMessage(currentMessage);
			currentMessage = '';
		} catch (error) {
			console.error('Ошибка отправки сообщения:', error);
			alert('Не удалось отправить сообщение');
		}
	}

	function handleKeyPress(event: KeyboardEvent) {
		if (event.key === 'Enter' && !event.shiftKey) {
			event.preventDefault();
			sendMessage();
		}
	}
</script>

<div class="chat-area">
	<div class="messages" id="messages-container">
		{#each messages as message}
			<div class="message {message.sender}">
				<div class="message-content">
					<p>{message.text}</p>
					<small class="timestamp">
						{message.timestamp.toLocaleTimeString()}
					</small>
				</div>
			</div>
		{/each}
	</div>

	<div class="message-input">
		<input 
			bind:value={currentMessage}
			on:keydown={handleKeyPress}
			placeholder={status === 'connected' ? "Введите сообщение..." : "Подключитесь для отправки сообщений"}
			disabled={status !== 'connected'}
			class="message-field"
		/>
		<button 
			on:click={sendMessage}
			disabled={!currentMessage.trim() || status !== 'connected'}
			class="send-btn"
		>
			📤
		</button>
	</div>
</div>

<style>
	.chat-area {
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	.messages {
		flex: 1;
		overflow-y: auto;
		padding: 20px;
		display: flex;
		flex-direction: column;
		gap: 15px;
	}

	.message {
		display: flex;
	}

	.message.me {
		justify-content: flex-end;
	}

	.message.peer {
		justify-content: flex-start;
	}

	.message-content {
		max-width: 70%;
		padding: 12px 16px;
		border-radius: 18px;
		position: relative;
	}

	.message.me .message-content {
		background: #667eea;
		color: white;
	}

	.message.peer .message-content {
		background: rgba(255, 255, 255, 0.9);
		color: #333;
	}

	.timestamp {
		font-size: 0.8em;
		opacity: 0.7;
		margin-top: 5px;
		display: block;
	}

	.message-input {
		display: flex;
		gap: 10px;
		padding: 20px;
		background: rgba(255, 255, 255, 0.1);
		border-top: 1px solid rgba(255, 255, 255, 0.2);
	}

	.message-field {
		flex: 1;
		padding: 15px 20px;
		border: none;
		border-radius: 25px;
		background: rgba(255, 255, 255, 0.9);
		font-size: 14px;
	}

	.message-field:disabled {
		background: rgba(255, 255, 255, 0.5);
		cursor: not-allowed;
	}

	.send-btn {
		padding: 15px 20px;
		border: none;
		border-radius: 25px;
		background: #667eea;
		color: white;
		cursor: pointer;
		transition: background 0.2s;
		font-size: 16px;
	}

	.send-btn:hover:not(:disabled) {
		background: #5a67d8;
	}

	.send-btn:disabled {
		background: #cbd5e0;
		cursor: not-allowed;
	}

	/* Анимация для новых сообщений */
	.message {
		animation: messageAppear 0.3s ease-out;
	}

	@keyframes messageAppear {
		from {
			opacity: 0;
			transform: translateY(10px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	/* Стилизация скроллбара */
	.messages::-webkit-scrollbar {
		width: 6px;
	}

	.messages::-webkit-scrollbar-track {
		background: rgba(255, 255, 255, 0.1);
		border-radius: 3px;
	}

	.messages::-webkit-scrollbar-thumb {
		background: rgba(255, 255, 255, 0.3);
		border-radius: 3px;
	}

	.messages::-webkit-scrollbar-thumb:hover {
		background: rgba(255, 255, 255, 0.5);
	}
</style>