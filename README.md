<div align="center">

# vectoracer

### Vector-based racing game

![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![Rust](https://img.shields.io/badge/Rust-WASM-000000?style=flat-square&logo=rust)
![Status](https://img.shields.io/badge/Status-Active-green?style=flat-square)

</div>

---

## What It Does

A vector-based racing game with a Next.js frontend and a Rust/WebAssembly tracer engine. Compute ray traces on the GPU-tier via compiled Rust, render and interact in the browser.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js + TypeScript |
| Engine | Rust → WebAssembly (tracer crate) |
| Styling | Tailwind CSS |
| Testing | Cypress E2E |
| Deploy | Vercel |

## Project Structure

```
vectoracer/
├── web/                    # Next.js frontend
│   ├── app/                # App Router pages
│   ├── components/         # React components
│   ├── hooks/              # Custom hooks
│   ├── workers/            # Web Workers
│   └── cypress/            # E2E tests
├── crates/
│   └── tracer/             # Rust WASM tracer engine
└── vercel.json             # Deployment config
```

## Quick Start

```bash
# Frontend
cd web
npm install
npm run dev

# Rust tracer (requires wasm-pack)
cd crates/tracer
wasm-pack build --target web
```

## License

All rights reserved.
