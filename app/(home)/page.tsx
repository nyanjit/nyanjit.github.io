import Link from 'next/link';
import { withBasePath } from '@/lib/shared';

const projects = [
  {
    name: 'NyanJIT',
    href: '/nyanjit',
    tagline: 'Native code generation from Go, without cgo.',
    body: 'Describe a function with the Builder or emit NyanJIT IR from your own front end. NyanJIT selects instructions, allocates registers and gives you a callable function, an assembly listing or relocatable bytes.',
  },
  {
    name: 'NyanCC',
    href: '/nyancc',
    tagline: 'A C23 compiler built on NyanJIT.',
    body: 'Run C programs in-process, write ELF, Mach-O and COFF objects and executables, or compile C into Go assembly and .syso files that link into a Go package. The command line follows gcc and clang.',
  },
  {
    name: 'NyanCL',
    href: '/nyancl',
    tagline: 'Tensor kernels and programs from Go, on CPUs and GPUs.',
    body: 'Compile small C-like kernels and multi-stage tensor programs from Go and run them on the CPU, or on CUDA and ROCm when you opt in. Prepared plans keep weights and state resident, and packed FP4, FP8, MXFP4 and NVFP4 storage feeds FP32 arithmetic.',
  },
  {
    name: 'Nyanfer',
    href: '/nyanfer',
    tagline: 'Language-model inference in Go, built on NyanCL.',
    body: 'Run Gemma 4, Nemotron, Qwen4 and SmolLM2 checkpoints from one command, on the CPU or on CUDA. A paged KV cache reuses prompt prefixes, and a paired harness checks results against a vLLM reference.',
  },
];

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center px-4 py-16">
      <img
        src={withBasePath('/img/nyanjit-logo-29x23-large.png')}
        alt="NyanJIT logo"
        width={162}
        className="mb-8 [image-rendering:pixelated]"
      />
      <h1 className="mb-3 text-center text-3xl font-bold">nyan docs</h1>
      <p className="mb-12 max-w-xl text-center text-fd-muted-foreground">
        Documentation for NyanJIT, NyanCC, NyanCL and Nyanfer.
      </p>
      <div className="grid w-full max-w-4xl gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <Link
            key={p.name}
            href={p.href}
            className="rounded-xl border bg-fd-card p-6 transition-colors hover:bg-fd-accent"
          >
            <h2 className="mb-1 text-xl font-semibold">{p.name}</h2>
            <p className="mb-3 text-sm font-medium text-fd-primary">{p.tagline}</p>
            <p className="text-sm text-fd-muted-foreground">{p.body}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
