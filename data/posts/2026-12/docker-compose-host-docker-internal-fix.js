window.onPostDataLoaded({
    "title": "Fix Docker Container Cant Reach Host Localhost",
    "slug": "docker-compose-host-docker-internal-fix",
    "language": "Docker",
    "code": "ECONNREFUSED",
    "tags": [
        "Docker",
        "Network",
        "Linux",
        "Windows",
        "Error Fix"
    ],
    "analysis": "<p>When running applications inside a Docker container, attempting to connect to a service running on the host machine using <code>http://localhost:3306</code> or <code>http://127.0.0.1:3306</code> fails with a connection refused error.</p>",
    "root_cause": "Each Docker container runs inside its own network namespace with its own loopback interface. Therefore, <code>localhost</code> inside the container maps to the container itself, not the host machine.",
    "bad_code": "curl http://localhost:8080\n# Error: curl: (7) Failed to connect to localhost port 8080: Connection refused",
    "solution_desc": "To allow Linux, Windows, and macOS containers to resolve the host machine, add <code>extra_hosts: - \"host.docker.internal:host-gateway\"</code> to your <code>docker-compose.yml</code> file, then update your app config to use <code>host.docker.internal</code>.",
    "good_code": "version: '3.8'\nservices:\n  app:\n    image: my-node-app\n    extra_hosts:\n      - \"host.docker.internal:host-gateway\"",
    "verification": "Exec into your container using <code>docker exec -it [container_name] sh</code> and run <code>curl http://host.docker.internal:[port]</code> to verify successful communication.",
    "date": "2026-12-09",
    "id": 1796806977,
    "type": "error"
});