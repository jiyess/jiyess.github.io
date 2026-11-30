---
layout: archive
title: "Software"
title_zh: "软件"
permalink: /software/
author_profile: true
---

<p class="research-intro">
  <span class="lang lang--en">A large part of my work ships as software — an integrated design-through-analysis platform, an open-source research library and industrial meshing tools that turn the methods behind my papers into something others can build on.</span>
  <span class="lang lang--zh">我的很大一部分工作以软件形式交付——一个设计—分析一体化平台、一个开源研究库与若干工业网格工具，将论文背后的方法转化为他人可在其上继续构建的东西。</span>
</p>

<div class="sw-card">
  <span class="sw-role"><span class="lang lang--en">Lead developer</span><span class="lang lang--zh">主开发者</span></span>
  <h2>DTATools <span style="font-weight:400; font-size:0.7em; color:#888;">(Design-Through-Analysis Tools)</span></h2>
  <p class="lang lang--en">DTATools is an <strong>integrated isogeometric CAD–CAE environment</strong> that keeps one spline model from design to analysis: <strong>design → simulate → optimize → redesign → re-analyze</strong>. CAD geometry is turned into analysis-suitable spline models, or immersed directly in a spline background grid so that no meshing is needed; optimized shapes are rebuilt as watertight B-spline solids and exported back to CAD (STEP / IGES). Beyond structural analysis it covers flow problems, e.g. pulsatile blood flow in a patient-specific aorta on a multi-patch spline model, validated against the spectral-element solver Nek5000. I lead its development.</p>
  <p class="lang lang--zh">DTATools 是一个<strong>等几何 CAD–CAE 一体化软件平台</strong>，从设计到分析始终使用同一个样条模型：<strong>设计 → 仿真 → 优化 → 重构 → 再分析</strong>。CAD 几何被转化为分析适用的样条模型，或直接浸入样条背景网格，无需划分网格；优化得到的形状可重建为水密的 B 样条实体，并导出回 CAD（STEP / IGES）。除结构分析外，它还支持流动问题，例如在多片样条模型上模拟患者特异性主动脉内的脉动血流，并与谱元求解器 Nek5000 进行了对比验证。我主导其开发。</p>
  <div class="sw-videos">
    <div class="sw-videos__col">
      <figure>
        <video controls preload="metadata" playsinline aria-labelledby="cap-dta1" poster="/images/research/poster-dtatools-workflow.jpg">
          <source src="/videos/dtatools-workflow.mp4" type="video/mp4">
        </video>
        <figcaption id="cap-dta1"><span class="lang lang--en">Design-through-analysis workflow: from a CAD part to an optimized, re-analyzed design</span><span class="lang lang--zh">设计—分析一体化流程：从 CAD 零件到优化并再分析的设计</span></figcaption>
      </figure>
    </div>
    <div class="sw-videos__col">
      <figure>
        <video controls preload="metadata" playsinline aria-labelledby="cap-dta2" poster="/images/research/poster-dtatools-aorta.jpg">
          <source src="/videos/dtatools-aorta.mp4" type="video/mp4">
        </video>
        <figcaption id="cap-dta2"><span class="lang lang--en">Isogeometric simulation of pulsatile blood flow in an aorta</span><span class="lang lang--zh">主动脉脉动血流的等几何仿真</span></figcaption>
      </figure>
    </div>
  </div>
  <p class="sw-links">
    <a href="/software/dtatools/"><strong><span class="lang lang--en">Project page →</span><span class="lang lang--zh">项目主页 →</span></strong></a> ·
    <a href="/software/dtatools/app/"><strong><span class="lang lang--en">Try it in the browser →</span><span class="lang lang--zh">在浏览器中试用 →</span></strong></a> ·
    <a href="/talks/2026-10-19-dlut-dalian">Talk (Dalian, 2026)</a> ·
    <a href="/files/pdf/slides/2026-10-19-Dalian/Ye-Ji_Dalian_DTATools.pdf" target="_blank">Slides</a>
  </p>
</div>

<div class="sw-card">
  <span class="sw-role"><span class="lang lang--en">Core developer</span><span class="lang lang--zh">核心开发者</span></span>
  <h2>G+Smo <span style="font-weight:400; font-size:0.7em; color:#888;">(Geometry + Simulation Modules)</span></h2>
  <img src="/images/research/software-gismo.jpg" alt="Isogeometric volumetric parameterization results produced with G+Smo">
  <p class="lang lang--en">G+Smo is a prominent <strong>open-source C++ library for isogeometric analysis</strong>, unifying geometry (NURBS / B-splines), discretization, and PDE simulation in one framework. As a member of the core development team, I contribute geometry-processing and analysis-suitable parameterization functionality and help maintain the library.</p>
  <p class="lang lang--zh">G+Smo 是一个知名的<strong>等几何分析开源 C++ 库</strong>，在同一框架内统一了几何（NURBS / B 样条）、离散化与 PDE 仿真。作为核心开发团队成员，我贡献了几何处理与分析适用参数化相关功能，并参与库的维护。</p>
  <p class="sw-links">
    <a href="https://gismo.github.io/" target="_blank">gismo.github.io</a> ·
    <a href="https://github.com/gismo/gismo" target="_blank">GitHub</a> ·
    <a href="https://doi.org/10.5281/zenodo.15231873" target="_blank">Zenodo (DOI)</a>
  </p>
</div>

<div class="sw-card">
  <span class="sw-role"><span class="lang lang--en">Lead developer</span><span class="lang lang--zh">主开发者</span></span>
  <h2>SplineMesh / SCORG™</h2>
  <img src="/images/research/software-splinemesh.jpg" alt="Spline-based structured mesh for a twin-screw compressor used in CFD simulation">
  <p class="lang lang--en">SplineMesh is a set of <strong>spline-based structured mesh-generation modules for screw machines</strong> (twin-screw compressors and expanders), feeding the deforming-geometry CFD workflow used with the commercial <strong>SCORG™</strong> toolchain. I lead its development, focusing on robustness, mesh quality, and tight integration with the simulation pipeline. This work received the ICSM 2024 Best Paper Award.</p>
  <p class="lang lang--zh">SplineMesh 是一套<strong>面向螺杆机械（双螺杆压缩机/膨胀机）的基于样条的结构化网格生成模块</strong>，为商业 <strong>SCORG™</strong> 工具链中的变形几何 CFD 流程提供网格。我主导其开发，聚焦稳健性、网格质量及与仿真流程的紧密集成。该工作获 ICSM 2024 最佳论文奖。</p>
  <div class="sw-videos">
    <div class="sw-videos__col">
      <figure>
        <video controls preload="metadata" playsinline aria-labelledby="cap-sm1" poster="/images/research/poster-splinemesh1.jpg">
          <source src="/videos/spline_mesh_1.mp4" type="video/mp4">
        </video>
        <figcaption id="cap-sm1"><span class="lang lang--en">Structured spline mesh generation</span><span class="lang lang--zh">结构化样条网格生成</span></figcaption>
      </figure>
      <figure>
        <video controls preload="metadata" playsinline aria-labelledby="cap-screw" poster="/images/research/poster-screw.jpg">
          <source src="/videos/screw_simulation.mp4" type="video/mp4">
        </video>
        <figcaption id="cap-screw"><span class="lang lang--en">CFD simulation on the spline mesh</span><span class="lang lang--zh">基于样条网格的 CFD 仿真</span></figcaption>
      </figure>
    </div>
    <div class="sw-videos__col">
      <figure>
        <video controls preload="metadata" playsinline aria-labelledby="cap-sm2" poster="/images/research/poster-splinemesh2.jpg">
          <source src="/videos/splinemesh_2.mp4" type="video/mp4">
        </video>
        <figcaption id="cap-sm2"><span class="lang lang--en">Deforming mesh over a rotation cycle</span><span class="lang lang--zh">一个转动周期内的网格变形</span></figcaption>
      </figure>
    </div>
  </div>
  <p class="sw-links">
    <a href="https://iopscience.iop.org/article/10.1088/1757-899X/1322/1/012014" target="_blank">ICSM 2024</a> ·
    <a href="https://doi.org/10.1007/s00366-024-02020-z" target="_blank">Engineering with Computers 2024</a>
  </p>
</div>
