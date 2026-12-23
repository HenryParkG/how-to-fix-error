window.onPostDataLoaded({
    "title": "Fix PyTorch torch.cuda.is_available() Returns False",
    "slug": "pytorch-cuda-is-available-false",
    "language": "Python",
    "code": "CUDA_UNAVAILABLE",
    "tags": [
        "Python",
        "Linux",
        "Windows",
        "Docker",
        "Error Fix"
    ],
    "analysis": "<p>When running <code>torch.cuda.is_available()</code> in PyTorch, it unexpectedly returns <code>False</code> even though your system has a dedicated NVIDIA GPU installed and functional drivers present.</p>",
    "root_cause": "This typically occurs because the installed version of PyTorch was compiled for CPU-only execution, or there is a version mismatch between the local NVIDIA CUDA Toolkit and the CUDA runtime bundled with your PyTorch wheel.",
    "bad_code": "import torch\nprint(torch.cuda.is_available())  # Returns False",
    "solution_desc": "<p>First, verify your driver installation using <code>nvidia-smi</code>. Then, uninstall your current CPU-only PyTorch build and reinstall the correct variant matching your CUDA version from the official PyTorch repository using <code>pip</code> or <code>conda</code>.</p>",
    "good_code": "pip uninstall torch torchvision torchaudio\npip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu118",
    "verification": "<p>Run <code>python -c \"import torch; print(torch.cuda.is_available(), torch.cuda.get_device_name(0) if torch.cuda.is_available() else 'No GPU')\"</code> in your terminal and verify it returns <code>True</code> and your GPU model name.</p>",
    "date": "2026-12-23",
    "id": 1797999160,
    "type": "error"
});