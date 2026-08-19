import { evesText } from './eves.mjs';

const todayDiv = document.getElementById('today');
const daysTillChristmasDiv = document.getElementById('daysTillChristmas');
const shareButton = document.getElementById('share');
const shareLabel = document.getElementById('shareLabel');
const shareUrl = document.querySelector('link[rel="canonical"]').href;

// The server already rendered today's eves; this recomputes them from the
// visitor's own clock, which matters across midnight and time zones
const { todayText, daysTillChristmasText } = evesText(new Date());

todayDiv.textContent = todayText;
daysTillChristmasDiv.textContent = daysTillChristmasText;

shareButton.addEventListener('click', async () => {
	const shareText = `Today is ${todayText} ${daysTillChristmasText}`;

	if (navigator.share) {
		try {
			await navigator.share({
				title: document.title,
				text: shareText,
				url: shareUrl
			});
		} catch (error) {
			// The share sheet throws this when you back out of it
			if (error.name !== 'AbortError') {
				throw error;
			}
		}

		return;
	}

	await navigator.clipboard.writeText(shareUrl);
	shareLabel.textContent = 'Link copied!';
	setTimeout(() => {
		shareLabel.textContent = 'Share the eves';
	}, 2000);
});
