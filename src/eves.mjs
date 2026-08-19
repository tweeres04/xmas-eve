const msPerDay = 24 * 60 * 60 * 1000;

// Compared as calendar dates rather than timestamps so a DST shift between
// now and Christmas can't knock the count off by one
function differenceInCalendarDays(later, earlier) {
	const utcLater = Date.UTC(
		later.getFullYear(),
		later.getMonth(),
		later.getDate()
	);
	const utcEarlier = Date.UTC(
		earlier.getFullYear(),
		earlier.getMonth(),
		earlier.getDate()
	);

	return Math.round((utcLater - utcEarlier) / msPerDay);
}

export function daysTillChristmas(now) {
	let xmas = new Date(now.getFullYear(), 11, 25);

	if (differenceInCalendarDays(xmas, now) < 0) {
		xmas = new Date(now.getFullYear() + 1, 11, 25);
	}

	return differenceInCalendarDays(xmas, now);
}

export function evesText(now) {
	const difference = daysTillChristmas(now);

	return {
		todayText: `Christmas ${buildEves([], difference)}`,
		daysTillChristmasText: `(${difference} day${
			difference === 1 ? '' : 's'
		} till Christmas)`
	};
}

function buildEves(currentEves, numberOfEves) {
	return numberOfEves > 0
		? buildEves([...currentEves, 'Eve'], numberOfEves - 1)
		: currentEves.join(' ');
}
