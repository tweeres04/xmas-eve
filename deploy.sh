ssh server -T <<'EOL'
	cd xmas-eve && \
	git fetch && git reset --hard origin/main && \
	docker compose up --build -d
EOL
