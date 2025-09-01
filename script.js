function generateReply() {
	try {
		timeDiv.classList.remove('removed');
		timeDiv.classList.add('time');
		const chatBody = document.getElementById('chatBody');
		const message = document.getElementById('message').value;
		let msg = message.replaceAll('Mylo', '').trim().toLowerCase();
		const messageDiv = document.createElement('div');
		messageDiv.classList.add('user-message');
		messageDiv.append(message);
		chatBody.append(messageDiv);
		const replyDiv = document.createElement('div');
		replyDiv.classList.add('chatbot-message');
		replyDiv.innerText = 'Thinking...';
		chatBody.append(replyDiv);
		function reply(text) {
			setTimeout(() => {
				replyDiv.innerText = text;
			}, 2000);
			chatBody.scrollTop = chatBody.scrollHeight;
		}
		const key = "AIzaSyCrpmasnF4egpUSMD4gLWgXfShrB1fKe8I"
		const link = fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'X-goog-api-key': key
			},			body: JSON.stringify({
				'contents': [
					{
						'parts': [
							{
								'text': msg
							}
						]
					}
				]
			})
		}).then(response => response.json()).then(res => {
				if (!res.candidates) {
				replyDiv.innerText =
					'Looks like you managed to defeat a Robot!.\n(I ran into an error, Sorry!)';
				return;
			}
			const reply = res.candidates[0].content.parts[0].text;
			console.log(reply)
			if (!reply) return;
			replyDiv.innerText = reply;
		})
		chatBody.scrollTop = chatBody.scrollHeight;
	} catch (err) {
		console.log(err);
	}
}
