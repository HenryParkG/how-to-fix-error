window.onPostDataLoaded({
    "title": "jonathanmuller/NoModem: LTE Stack and SoftSIM on ESP32-S3",
    "slug": "jonathanmuller-nomodem-esp32-s3-software-lte-stack",
    "language": "Rust",
    "code": "Trend",
    "tags": [
        "Tech Trend",
        "GitHub",
        "Hardware",
        "Network"
    ],
    "analysis": "<p><code>jonathanmuller/NoModem</code> has gone viral across the embedded systems and security research communities by demonstrating fully functional LTE cellular communication on an unmodified $5 ESP32-S3 microcontroller. Instead of relying on expensive, power-hungry external cellular baseband chips (such as Quectel or SIMCom modules) or physical SIM cards, the project repurposes the ESP32-S3 2.4GHz RF transceiver as a software-defined radio capable of transmitting and receiving LTE frames, integrating an on-chip SoftSIM and IP stack.</p>",
    "root_cause": "Implements an optimized, software-defined LTE physical layer (PHY), MAC, and RRC stack directly onto the ESP32-S3 dual-core Xtensa architecture; features a purely algorithmic SoftSIM implementation and provides standard BSD-like TCP/UDP sockets without external RF frontend silicon.",
    "bad_code": "git clone https://github.com/jonathanmuller/NoModem.git\ncd NoModem\ncargo install espflash\nidf.py set-target esp32s3\nidf.py build",
    "solution_desc": "<p>Adopt this project for low-cost IoT telemetry proof-of-concepts, emergency out-of-band communication research, and academic exploration of cellular protocols. It is ideal for hobbyists, security researchers evaluating baseband protocols, and engineers looking to drastically reduce Bill of Materials (BOM) costs in experimental cellular IoT nodes where low throughput is acceptable.</p>",
    "good_code": "# Flash the cell scanner and socket demo to ESP32-S3\nespflash flash --monitor target/xtensa-esp32s3-none-elf/release/nomodem_demo\n\n# Example config in sdkconfig.defaults\nCONFIG_NOMODEM_ENABLE_SOFTSIM=y\nCONFIG_NOMODEM_OPERATOR_MCC=310\nCONFIG_NOMODEM_OPERATOR_MNC=410\nCONFIG_NOMODEM_SOCKET_TCP_ENABLE=y",
    "verification": "The project represents a groundbreaking milestone in edge SDR engineering, proving that standard consumer Wi-Fi silicon can emulate non-Wi-Fi cellular protocols. Expect further community developments around power optimization, band support, and regulatory compliance investigations as software-defined cellular stacks continue to mature on commodity microcontrollers.",
    "date": "2026-12-19",
    "id": 1797678903,
    "type": "trend"
});