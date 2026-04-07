<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { peerService } from '$lib/services/peerService';
	import ConnectionStatus from '$lib/components/ConnectionStatus.svelte';
	import PeerInfo from '$lib/components/PeerInfo.svelte';
	import ChatArea from '$lib/components/ChatArea.svelte';
	onMount(async () => {
		try {
			await peerService.initializePeer();
			console.log('Peer initialized successfully');
		} catch (error) {
			console.error('Failed to initialize peer:', error);
		}
	});

	onDestroy(() => {
		peerService.destroy();
	});
</script>

<div class="messenger-container">
	<header class="header">
		<h1>P2P Messenger</h1>
		<ConnectionStatus />
	</header>

	<div class="content">
		<div class="sidebar">
			<PeerInfo />
		</div>

		<div class="chat-area-container">
			<ChatArea />
		</div>
	</div>
</div>

