---
layout: page
title: GPU Programming Using OpenACC
description: GPU acceleration of computational physics benchmarks and a 2D GRHD Fortran code using OpenACC
img: assets/img/OpenACC-GRHD-Thumbnail.svg
importance: 1
category: work
---

# GPU Programming Using OpenACC: From Computational Physics Benchmarks to a 2D GRHD Code

**Research Project I (RP I)** | **Supervisor:** Dr. Sudip K. Garain  
Department of Physical Sciences, IISER Kolkata · December 2026

> **Full Report:** [Read / Download PDF]({{ '/assets/pdf/23MS096_RP1_OpenACC_Report.pdf' | relative_url }})

---

## Overview

Large-scale physics simulation codes are often written in Fortran and spend most of their runtime inside compute- and memory-intensive loops. Using **OpenACC** compiler directives (`!$acc`), this project accelerated existing Fortran simulation codes on an **NVIDIA GeForce RTX 4050 Laptop GPU** (`nvfortran`, NVIDIA HPC SDK) against single-threaded CPU baselines on an **Intel Core i7-14700HX** (`gfortran 13.3.0` / `nvfortran`, `-O3`).

The work was carried out in two stages:
1. **Part 1 — Learning & Benchmarking OpenACC:** Profiled and iteratively optimized two Computational Physics modules (2D Heat Equation and RK4 Particle Trajectory).
2. **Part 2 — Porting a 2D GRHD Code to GPU:** Applied OpenACC directives, profiling, and validation to Dr. Sudip K. Garain's ~5,000-line 2D General Relativistic Hydrodynamics (GRHD) Fortran code.

---

## Part 1: Computational Physics Benchmarks

CPU profiling with **ScoreP** and **CUBE** confirmed that nearly all runtime resided in `run_heat_diffusion` (Crank–Nicolson 2D Heat Equation) and `run_particle_ensemble` (RK4 particle trajectories in a flat-bottomed well with constant drag).

Subsequent GPU profiling with **NVIDIA Nsight Compute** revealed contrasting bottlenecks:
- **2D Heat Module (Memory-Bound):** 94.76% memory throughput vs. 36.54% compute throughput.
- **RK4 Particle Module (Compute-Bound):** 81.64% compute throughput vs. 9.91% memory throughput.

### Optimization Results (10,000 × 10,000 Heat Plate & 20,000,000 Particles)

Averaged over 5 runs (`nvfortran` GPU vs. `gfortran` CPU baseline):

| Version | RK4 (s) | Heat (s) | Total (s) | Speedup |
| :--- | :---: | :---: | :---: | :---: |
| CPU (`gfortran`) | 235.35 | 839.82 | 1075.98 | 1.00× |
| OpenACC Baseline | 28.44 | 94.13 | 123.26 | 8.73× |
| Explicit Data | 28.65 | 93.90 | 123.36 | 8.72× |
| Fixed Arrays | 28.35 | 94.14 | 123.14 | 8.74× |
| **Odd-Even Update** | **30.45** | **47.32** | **78.71** | **13.67×** |
| Async (overlapped) | 124.20 | 110.03 | 125.52 | 8.57× |
| Tiling (4 × 32) | 30.22 | 99.62 | 130.56 | 8.24× |
| Constant Memory | 29.39 | 94.77 | 125.84 | 8.55× |

**Key Takeaways:**
- **Odd-Even Update** halved the memory-bound Heat runtime (`94.13 s → 47.32 s`), achieving **17.75×** on the heat module and **13.67×** overall.
- **GPU Initialization** avoided transferring 1.92 GB from host to device, cutting initialization time by **7×** (`1.823 s → 0.260 s`).
- **Column-Major Tiling:** `(4 × 32)` outperformed `(32 × 4)` (`99.62 s` vs. `118.82 s`), consistent with Fortran's column-major layout, while `collapse(2)` remained fastest overall.

---

## Part 2: Accelerating the 2D GRHD Fortran Code

### OpenACC Implementation
- **Persistent GPU Data:** Kept major simulation arrays (`u`, `v`, `u_save`, `xFlux`, `yFlux`, metric and grid arrays) resident on the GPU via `!$acc enter data copyin(...)`, copying `v` back to host (`!$acc update host(v)`) only for snapshot output.
- **Parallel Kernels & Device Routines:** Parallelized `BOUNDARY`, `MAKE_SLOPE`, `MAKE_FLUX`, `TIME_UPDATE`, `PROTECTION`, `cons_to_prim`, `TIMESTEP`, and `ERROR_CALC_2D` with `!$acc parallel loop collapse(2)`, marked helper routines (`rtsafe`, `funcd`, `prim_to_cons_ptwise`, `cyl_rs_hll_ptwise`) with `!$acc routine seq`, and inlined `BUILD_SOURCE` into `TIME_UPDATE`.
- **Asynchronous Streams:** Dispatched independent `x`- and `y`-directional loops in `MAKE_SLOPE` and `MAKE_FLUX` onto two concurrent async streams synchronized with `!$acc wait`.

### Performance Results ($t = 0 \to 10.0$)

| Grid Dimension | CPU Time (`gfortran`) | GPU Time (`nvfortran`, RTX 4050) | Speedup |
| :--- | :---: | :---: | :---: |
| 128 × 128 | 3.331 s | 0.972 s | 3.43× |
| 256 × 256 | 1 m 17.76 s | 6.323 s | 12.30× |
| **512 × 512** | **247 m 10.3 s** | **15 m 28.5 s** | **15.98×** |

Profiling the 256 × 256 run with **NVIDIA Nsight Systems** showed ~4.0 s of GPU compute (54% in `error_calc_2d`, 16.0% in `make_flux`, 9.0% in `time_update`, 8.5% in `make_slope`, 4.2% in `cons_to_prim`) and ~2.2 s of CPU file I/O (`WRITE_FILE`).

---

## Validation & `TIMESTEP` Investigation

While validating 256 × 256 runs at $t = 10.0$ (`cfl = 0.9`), both CPU compilers (`gfortran` vs. `nvfortran`) and the GPU initially diverged and took different timestep counts (284 / 288 / 279), even though the first 5 steps agreed to $\text{mean}|\Delta\rho| = 2.05 \times 10^{-14}$.

Inspecting `TIMESTEP` showed extra `xcen` and `sinyc` factors in `tempa` that did not match the flux update in `TIME_UPDATE`. Removing those extra factors empirically restored consistency across all runs:
- All three runs (`gfortran` CPU, `nvfortran` CPU, `nvfortran` GPU) took the exact same **431 timesteps**.
- $\rho\ L_\infty$ dropped from `27.60` to `0.0158`.
- Maximum CPU–GPU density difference dropped from `36.11` to **$3.25 \times 10^{-11}$** at $t = 10.0$ (pending analytical confirmation).

---

## Tools & Technologies

- **Languages & Compilers:** Fortran, OpenACC, `nvfortran` (NVIDIA HPC SDK), `gfortran`
- **Profiling & Analysis:** ScoreP, CUBE, NVIDIA Nsight Compute, NVIDIA Nsight Systems
