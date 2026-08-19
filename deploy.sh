# Switch to origin/master once docker-selfhost is merged at DNS cutover
ssh server -T <<'EOL'
	cd xmas-eve && \
	git fetch && git reset --hard origin/docker-selfhost && \
	docker compose up --build -d
EOL
