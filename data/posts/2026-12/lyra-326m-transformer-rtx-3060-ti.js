window.onPostDataLoaded({
    "title": "Lyra: Training a 326M LLM from Scratch on an RTX 3060 Ti",
    "slug": "lyra-326m-transformer-rtx-3060-ti",
    "language": "Python",
    "code": "Trend",
    "tags": [
        "Tech Trend",
        "GitHub",
        "Python",
        "Hardware"
    ],
    "analysis": "<p><code>luka0x12/Lyra</code> has gained widespread attention on GitHub as a practical blueprint for consumer-hardware AI training. It demonstrates how to train a 326M-parameter decoder-only Transformer from scratch on 6.4 billion tokens using a single 8GB NVIDIA RTX 3060 Ti desktop GPU, democratizing end-to-end model creation without enterprise infrastructure.</p>",
    "root_cause": "Lyra provides a self-contained, reproducible pipeline combining custom BPE tokenization, FlashAttention-2, BF16 mixed-precision training, gradient accumulation, and Supervised Fine-Tuning (SFT) within strict VRAM constraints.",
    "bad_code": "git clone https://github.com/luka0x12/Lyra.git\ncd Lyra\npip install -r requirements.txt",
    "solution_desc": "Lyra is ideal for researchers, educators, and indie developers who want to study foundational LLM pretraining dynamics, test novel architecture modifications, or deploy domain-specific SLMs (Small Language Models) without expensive cloud compute clusters.",
    "good_code": "from lyra.model import LyraForCausalLM\nfrom lyra.tokenizer import Tokenizer\n\ntokenizer = Tokenizer(\"checkpoints/tokenizer.model\")\nmodel = LyraForCausalLM.from_pretrained(\"checkpoints/lyra-326m-sft\")\n\nprompt = \"Write a Python function to check for primes:\"\ninput_ids = tokenizer.encode(prompt, return_tensors=\"pt\")\noutput_ids = model.generate(input_ids, max_new_tokens=128, temperature=0.7)\nprint(tokenizer.decode(output_ids[0]))",
    "verification": "The project proves that algorithmic efficiency, optimized kernels like <code>FlashAttention</code>, and clean token pipelines make training functional small language models accessible on sub-$350 consumer hardware.",
    "date": "2026-12-05",
    "id": 1796447775,
    "type": "trend"
});