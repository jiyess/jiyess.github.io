---
title: "Bridging CAD and CAE through Isogeometric Analysis: DTATools"
collection: talks
type: "Poster presentation"
permalink: /talks/2026-11-30-ducoms-Utrecht
venue: "Dutch Computational Science Day (DUCOMS 2026)"
date: 2026-11-30
location: "Utrecht, Netherlands"
---

[Poster](/files/talks/2026-11-30-ducoms-Utrecht/2026-11-30-ducoms-Utrecht-poster.pdf),
[Conference Link](https://ducomsday.nl/),
[DTATools project page](/software/dtatools/)

**<span class="award">Best Poster Award – Presentation + Visualization</span>**

Poster by Ye Ji, Jingya Li and Matthias Möller.

DTATools (Design-Through-Analysis Tools) follows one spline model from design to print. Today a CAD model passes through six hand-offs before it is analysed: clean-up, meshing, solving, optimization, a triangulated layout and manual re-modelling. DTATools replaces them with a single geometric model. CAD solids are analysed directly without meshing, topology-optimized layouts are rebuilt automatically as watertight CAD, and the rebuilt part can then be simulated layer by layer as it is printed.

The poster follows one part, a bearing housing, through all six steps. The optimized layout keeps 35 % of the material and is rebuilt into 118 spline faces. Two independent analyses of the rebuilt solid, one body-fitted and one immersed, agree to within 1.9 %, and the part keeps 53 % of the stiffness with 35 % of the mass. A test part read directly from STEP is analysed on an immersed grid with no body-fitted mesh. A semi-analytical laser powder bed fusion model then simulates the printing of the rebuilt part. The same kernel also covers dynamics, fluid–structure interaction, shells, contact and flow, and is verified against published benchmarks.

<a href="/files/talks/2026-11-30-ducoms-Utrecht/2026-11-30-ducoms-Utrecht-poster.pdf" target="_blank"><img src="/images/talks/2026-11-30-ducoms-Utrecht/poster.jpg" alt="DUCOMS 2026 poster: Bridging CAD and CAE through Isogeometric Analysis: DTATools" style="max-width: 560px; width: 100%; height: auto;"></a>

Keywords: **Isogeometric Analysis**, **CAD-CAE Integration**, **Design-Through-Analysis**, **DTATools**, **Topology Optimization**, **Additive Manufacturing**
