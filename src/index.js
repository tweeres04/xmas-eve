import differenceInDays from 'date-fns/difference_in_days';
import startOfDay from 'date-fns/start_of_day';

const todayDiv = document.getElementById('today');
const daysTillChristmasDiv = document.getElementById('daysTillChristmas');
const shareButton = document.getElementById('share');
const shareLabel = document.getElementById('shareLabel');
const shareUrl = document.querySelector('link[rel="canonical"]').href;

const today = startOfDay(new Date());
let xmas = new Date(today.getFullYear(), 11, 25);

if (today > xmas) {
	xmas = new Date(today.getFullYear() + 1, 11, 25);
}

const difference = differenceInDays(xmas, today);

const todayText = `Christmas ${buildEves([], difference)}`;
const daysTillChristmasText = `(${difference} day${
	difference === 1 ? '' : 's'
} till Christmas)`;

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

function buildEves(currentEves, numberOfEves) {
	return numberOfEves > 0
		? buildEves([...currentEves, 'Eve'], numberOfEves - 1)
		: currentEves.join(' ');
}
