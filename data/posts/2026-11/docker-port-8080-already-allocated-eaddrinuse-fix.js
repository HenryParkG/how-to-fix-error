window.onPostDataLoaded({
    "title": "Docker Port 8080 Already Allocated: EADDRINUSE Fix",
    "slug": "docker-port-8080-already-allocated-eaddrinuse-fix",
    "language": "Docker",
    "code": "EADDRINUSE",
    "tags": [
        "Docker",
        "Linux",
        "Windows",
        "macOS",
        "Network",
        "Error Fix"
    ],
    "analysis": "<p>This error, <code>Bind for 0.0.0.0:8080 failed: port is already allocated</code>, occurs when Docker attempts to start a container and map a port on your host machine (e.g., <code>8080</code>) to a port inside the container, but another process on your host is already using that specific port. The operating system prevents two applications from listening on the same TCP port at the same time, leading to a <code>EADDRINUSE</code> (Address already in use) error.</p>",
    "root_cause": "<code>TCP port binding failure due to an active listener on the host machine on the same port that Docker is attempting to map.</code>",
    "bad_code": "Error response from daemon: driver failed programming external connectivity on endpoint ... Bind for 0.0.0.0:8080 failed: port is already allocated",
    "solution_desc": "<p>To resolve this, you need to either identify and terminate the process currently using the port, or configure your Docker container to use a different port on the host.</p><ol><li><b>Identify the process using the port:</b><ul><li><b>On Linux/macOS:</b> Open a terminal and run <code>sudo lsof -i :8080</code> (replace <code>8080</code> with your port). This will show you the process ID (PID) and the command.</li><li><b>On Windows:</b> Open Command Prompt or PowerShell as administrator and run <code>netstat -ano | findstr :8080</code>. Note the PID in the last column. Then, run <code>tasklist /fi \"PID eq [PID_NUMBER]\"</code> to identify the process name.</li></ul></li><li><b>Terminate the conflicting process (if appropriate):</b> Once you have the PID, you can terminate the process.<ul><li><b>On Linux/macOS:</b> <code>kill -9 [PID_NUMBER]</code></li><li><b>On Windows:</b> <code>taskkill /PID [PID_NUMBER] /F</code></li></ul><p>Be cautious when killing processes, especially if you're unsure what they are. Ensure it's not a critical system service.</p></li><li><b>Use a different host port for your Docker container:</b> If you cannot or do not want to terminate the conflicting process, modify your Docker command or <code>docker-compose.yml</code> to map to an available port on your host.</li></ol>",
    "good_code": "# Find process on Linux/macOS\nsudo lsof -i :8080\n\n# Find process on Windows\nnetstat -ano | findstr :8080\ntasklist /fi \"PID eq [PID_NUMBER]\"\n\n# Kill process on Linux/macOS\nkill -9 [PID_NUMBER]\n\n# Kill process on Windows\ntaskkill /PID [PID_NUMBER] /F\n\n# Run Docker with a different host port (e.g., 8081)\ndocker run -p 8081:8080 your_image_name",
    "verification": "<p>After applying the fix (either by killing the conflicting process or changing the port mapping), attempt to start your Docker container again. If the issue is resolved, the container should start successfully without the <code>port is already allocated</code> error. You can further verify by running <code>docker ps</code> to see your container running and checking if the exposed port is accessible.</p>",
    "date": "2026-11-29",
    "id": 1795964166,
    "type": "error"
});