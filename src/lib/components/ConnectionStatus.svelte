<script lang="ts">
	import { connectionStore } from '../stores/connectionStore';

	$: status = $connectionStore.status;
	$: error = $connectionStore.error;
</script>

<div class="connection-status">
	<span class="status-indicator {status}" title={status}></span>
	<span class="status-text">
		{#if status === 'connected'}
			Подключено
		{:else if status === 'connecting'}
			Подключение...
		{:else if status === 'error'}
			Ошибка: {error}
		{:else}
			Отключено
		{/if}
	</span>
</div>

<style>
	.connection-status {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.status-indicator {
		width: 12px;
		height: 12px;
		border-radius: 50%;
	}

	.status-indicator.connected {
		background: #4caf50;
		box-shadow: 0 0 10px #4caf50;
	}

	.status-indicator.connecting {
		background: #ff9800;
		box-shadow: 0 0 10px #ff9800;
	}

	.status-indicator.error {
		background: #f44336;
		box-shadow: 0 0 10px #f44336;
	}

	.status-indicator.disconnected {
		background: #9e9e9e;
	}

	.status-text {
		color: white;
		font-weight: 500;
		font-size: 14px;
	}
</style>