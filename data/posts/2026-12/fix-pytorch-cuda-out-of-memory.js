window.onPostDataLoaded({
    "title": "Fix PyTorch CUDA Out of Memory Allocation Errors",
    "slug": "fix-pytorch-cuda-out-of-memory",
    "language": "Python",
    "code": "CUDA_OOM",
    "tags": [
        "Python",
        "Linux",
        "Hardware",
        "Error Fix"
    ],
    "analysis": "<p>PyTorch raises a <code>torch.cuda.OutOfMemoryError</code> when the allocated and cached VRAM on the target GPU exceeds its physical capacity. This commonly happens during backward passes where activation tensors occupy memory, or when validation iterations unintentionally retain computation graphs without detaching tensors.</p>",
    "root_cause": "VRAM saturation caused by oversized mini-batches, full precision (FP32) tensors, tensor history retention across iterations, or unreleased cached blocks in the PyTorch CUDA memory allocator.",
    "bad_code": "RuntimeError: CUDA out of memory. Tried to allocate 512.00 MiB (GPU 0; 11.76 GiB total capacity; 10.98 GiB already allocated; 412.19 MiB free; 11.20 GiB reserved in total by PyTorch)",
    "solution_desc": "<p>1. Reduce <code>batch_size</code> and implement gradient accumulation to preserve the effective batch size without exceeding memory limits.</p><p>2. Enable Automatic Mixed Precision (AMP) using <code>torch.amp.autocast</code> and <code>GradScaler</code> to cut activation memory roughly in half.</p><p>3. Enforce <code>torch.no_grad()</code> during validation and periodically invoke <code>torch.cuda.empty_cache()</code> to free unused cached blocks.</p>",
    "good_code": "import torch\nfrom torch.cuda.amp import autocast, GradScaler\n\ndevice = torch.device('cuda' if torch.cuda.is_available() else 'cpu')\nscaler = GradScaler()\naccumulation_steps = 4\n\nmodel.train()\noptimizer.zero_grad()\n\nfor i, (inputs, targets) in enumerate(dataloader):\n    inputs, targets = inputs.to(device), targets.to(device)\n    \n    with autocast():\n        outputs = model(inputs)\n        loss = criterion(outputs, targets) / accumulation_steps\n        \n    scaler.scale(loss).backward()\n    \n    if (i + 1) % accumulation_steps == 0:\n        scaler.step(optimizer)\n        scaler.update()\n        optimizer.zero_grad()\n\n# Validation evaluation\nmodel.eval()\ntorch.cuda.empty_cache()\nwith torch.no_grad():\n    for inputs, targets in val_loader:\n        inputs = inputs.to(device)\n        outputs = model(inputs)",
    "verification": "Run training while tracking VRAM with <code>nvidia-smi -l 1</code> or query current allocation in Python using <code>torch.cuda.memory_allocated()</code> to verify memory stays within threshold.",
    "date": "2026-12-19",
    "id": 1797649810,
    "type": "error"
});