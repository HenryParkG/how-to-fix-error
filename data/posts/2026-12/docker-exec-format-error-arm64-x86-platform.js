window.onPostDataLoaded({
    "title": "Fix Docker exec format error Running ARM64 on x86_64",
    "slug": "docker-exec-format-error-arm64-x86-platform",
    "language": "Docker",
    "code": "EXEC_FORMAT_ERROR",
    "tags": [
        "Docker",
        "Linux",
        "Error Fix"
    ],
    "analysis": "<p>When attempting to run or build a Docker container on an <code>x86_64</code> (AMD64) host machine, the container crashes immediately upon startup with an error like <code>standard_init_linux.go: exec user process caused: exec format error</code>.</p><p>This error occurs because the binary inside the container was compiled for an incompatible CPU architecture (such as <code>aarch64</code>/<code>ARM64</code>), and the host operating system's kernel cannot directly execute the foreign machine instructions without an emulation layer like QEMU.</p>",
    "root_cause": "The container image contains ELF binaries compiled for <code>ARM64</code> (aarch64), but the host runs an <code>x86_64</code> kernel without configured <code>binfmt_misc</code> handlers and QEMU multi-architecture emulation.",
    "bad_code": "docker run -it --name my_app arm64v8/ubuntu:latest\n# Output:\n# exec /bin/bash: exec format error",
    "solution_desc": "<p>To resolve this, specify the correct target platform using <code>--platform linux/amd64</code> if a native build exists, or register multi-architecture support via QEMU using <code>tonistiigi/binfmt</code> to emulate ARM64 instructions on x86_64 hardware.</p>",
    "good_code": "# Solution 1: Force pulling and running the native x86_64 image variant\ndocker run --platform linux/amd64 -it ubuntu:latest bash\n\n# Solution 2: Enable QEMU binfmt emulation on x86_64 to execute ARM64 images\ndocker run --privileged --rm tonistiigi/binfmt --install all\ndocker run --platform linux/arm64 -it arm64v8/ubuntu:latest uname -m",
    "verification": "Run <code>docker run --rm arm64v8/ubuntu uname -m</code> on your host. If it outputs <code>aarch64</code> without raising <code>exec format error</code>, emulation is working as expected.",
    "date": "2026-12-04",
    "id": 1796386069,
    "type": "error"
});