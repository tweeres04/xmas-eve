import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import { evesText } from './src/eves.mjs';

const dist = join(dirname(fileURLToPath(import.meta.url)), 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const port = process.env.PORT ?? 3000;

const todayPlaceholder = '<p id="today"></p>';
const daysPlaceholder = '<p id="daysTillChristmas"></p>';

// Fail at boot rather than quietly serving empty tags: if the HTML minifier
// ever reshapes these, crawlers silently go back to seeing no countdown
for (const placeholder of [todayPlaceholder, daysPlaceholder]) {
	if (!template.includes(placeholder)) {
		throw new Error(`Could not find ${placeholder} in the built HTML`);
	}
}

function renderIndex(request, response) {
	const { todayText, daysTillChristmasText } = evesText(new Date());

	response
		.set('Cache-Control', 'no-cache')
		.send(
			template
				.replace(todayPlaceholder, `<p id="today">${todayText}</p>`)
				.replace(
					daysPlaceholder,
					`<p id="daysTillChristmas">${daysTillChristmasText}</p>`
				)
		);
}

const app = express();

app.get('/', renderIndex);
app.get('/index.html', renderIndex);
app.use(express.static(dist));

app.listen(port, () => {
	console.log(`How many eves listening on ${port}`);
});
