---
layout: archive
title: "Research"
title_zh: "研究"
permalink: /research/
author_profile: true
---

<p class="research-intro">
  <span class="lang lang--en">My research builds mathematically robust bridges from CAD geometry to simulation: high-quality spline parameterizations that let a single model be both designed and analyzed, together with the fast, reliable methods that make this practical for complex and industrial problems.</span>
  <span class="lang lang--zh">我的研究致力于在 CAD 几何与仿真之间架起数学上稳健的桥梁：构造高质量的样条参数化，使同一套模型既可用于设计又可直接用于分析，并发展使之在复杂与工业问题中切实可行的快速、可靠方法。</span>
</p>

<nav class="pipeline" aria-label="Research pipeline">
  <div class="pipeline__stage">
    <h3><span class="lang lang--en">1 · CAD geometry</span><span class="lang lang--zh">1 · CAD 几何</span></h3>
    <ul>
      <li><a href="#dtatools"><span class="lang lang--en">Design models, STEP / B-rep</span><span class="lang lang--zh">设计模型、STEP / B-rep</span></a></li>
      <li><a href="#multipatch"><span class="lang lang--en">Boundary parameter matching</span><span class="lang lang--zh">边界参数匹配</span></a></li>
    </ul>
  </div>
  <span class="pipeline__arrow" aria-hidden="true">→</span>
  <div class="pipeline__stage">
    <h3><span class="lang lang--en">2 · Parameterization</span><span class="lang lang--zh">2 · 参数化</span></h3>
    <ul>
      <li><a href="#parameterization"><span class="lang lang--en">Analysis-suitable (planar)</span><span class="lang lang--zh">分析适用（平面）</span></a></li>
      <li><a href="#volumetric"><span class="lang lang--en">Volumetric</span><span class="lang lang--zh">体参数化</span></a></li>
      <li><a href="#multipatch"><span class="lang lang--en">Multi-patch &amp; multi-sided</span><span class="lang lang--zh">多片与多边</span></a></li>
    </ul>
  </div>
  <span class="pipeline__arrow" aria-hidden="true">→</span>
  <div class="pipeline__stage">
    <h3><span class="lang lang--en">3 · Discretize &amp; solve</span><span class="lang lang--zh">3 · 离散与求解</span></h3>
    <ul>
      <li><a href="#solvers"><span class="lang lang--en">Preconditioned Anderson acceleration</span><span class="lang lang--zh">预处理 Anderson 加速</span></a></li>
      <li><a href="#fsi"><span class="lang lang--en">Parameterization-driven ALE</span><span class="lang lang--zh">参数化驱动的 ALE</span></a></li>
      <li><a href="#lbm"><span class="lang lang--en">Isogeometric lattice Boltzmann</span><span class="lang lang--zh">等几何格子 Boltzmann</span></a></li>
    </ul>
  </div>
  <span class="pipeline__arrow" aria-hidden="true">→</span>
  <div class="pipeline__stage">
    <h3><span class="lang lang--en">4 · Applications</span><span class="lang lang--zh">4 · 工程应用</span></h3>
    <ul>
      <li><a href="#twin-screw"><span class="lang lang--en">Twin-screw machines</span><span class="lang lang--zh">双螺杆机械</span></a></li>
      <li><a href="#additive-manufacturing"><span class="lang lang--en">Metal additive manufacturing</span><span class="lang lang--zh">金属增材制造</span></a></li>
      <li><a href="#fsi"><span class="lang lang--en">Fluid–structure interaction</span><span class="lang lang--zh">流固耦合</span></a></li>
    </ul>
  </div>
</nav>
<p class="pipeline__platform"><a href="#dtatools"><strong>DTATools</strong></a> <span class="lang lang--en">— one software platform that carries a single spline model through all four stages and back to CAD</span><span class="lang lang--zh">—— 让同一个样条模型贯穿上述四个环节并回到 CAD 的软件平台</span></p>

<div id="parameterization" class="research-item">
  <figure class="research-item__fig">
    <img src="/images/research/research-asg-parameterization.jpg" alt="Scaled-Jacobian quality field of an analysis-suitable spline parameterization of a butterfly-shaped domain">
    <figcaption><span class="lang lang--en">Scaled-Jacobian quality of an analysis-suitable parameterization</span><span class="lang lang--zh">分析适用参数化的 Scaled-Jacobian 质量分布</span></figcaption>
  </figure>
  <div class="research-item__body">
    <h2><span class="lang lang--en">Analysis-Suitable Parameterization for IGA</span><span class="lang lang--zh">面向 IGA 的分析适用参数化</span></h2>
    <p class="lang lang--en">A bijective, high-quality map from a parameter domain to the physical geometry is the foundation of isogeometric analysis. I develop <strong>optimization-based</strong> and <strong>PDE-based</strong> constructions that guarantee a strictly positive Jacobian (injectivity) and control element quality — so a single spline model serves both design and simulation, with no mesh conversion and no foldovers.</p>
    <p class="lang lang--zh">从参数域到物理几何的双射、高质量映射是等几何分析的基础。我发展了<strong>基于优化</strong>与<strong>基于 PDE</strong>的构造方法，保证 Jacobian 严格为正（单射性）并控制单元质量——使同一套样条模型同时服务于设计与仿真，无需网格转换、无翻转。</p>
    <p class="research-item__links"><strong>↳</strong> <a href="https://www.sciencedirect.com/science/article/pii/S0377042721002375" target="_blank">JCAM 2021</a> · <a href="https://www.sciencedirect.com/science/article/pii/S0167839623000237" target="_blank">CAGD 2023</a></p>
  </div>
</div>

<div id="volumetric" class="research-item research-item--reverse">
  <figure class="research-item__fig">
    <img src="/images/research/research-volumetric.jpg" alt="Trivariate volumetric spline parameterization of a duck-shaped solid with quality coloring">
    <figcaption><span class="lang lang--en">Trivariate (volumetric) parameterization of a 3D solid</span><span class="lang lang--zh">三维实体的三变量（体）参数化</span></figcaption>
  </figure>
  <div class="research-item__body">
    <h2><span class="lang lang--en">Volumetric (Trivariate) Parameterization</span><span class="lang lang--zh">三维（体）参数化</span></h2>
    <p class="lang lang--en">Engineering parts are three-dimensional. I extend analysis-suitable parameterization to <strong>trivariate volumetric</strong> spline models, producing watertight, regular interiors for solids with non-trivial shape and topology — the geometric input that downstream 3D simulation actually needs.</p>
    <p class="lang lang--zh">工程部件是三维的。我将分析适用参数化拓展到<strong>三变量（体）</strong>样条模型，为形状与拓扑非平凡的实体生成无缝、正则的内部——这正是后续三维仿真真正需要的几何输入。</p>
    <p class="research-item__links"><strong>↳</strong> <a href="https://www.sciencedirect.com/science/article/pii/S0167839622000176" target="_blank">CAGD 2022</a></p>
  </div>
</div>

<div id="multipatch" class="research-item">
  <figure class="research-item__fig">
    <img src="/images/research/research-multipatch.jpg" alt="Multi-patch decomposition of a complex domain into structured spline patches">
    <figcaption><span class="lang lang--en">Multi-patch decomposition of a complex domain</span><span class="lang lang--zh">复杂区域的多片分解</span></figcaption>
  </figure>
  <div class="research-item__body">
    <h2><span class="lang lang--en">Multi-Patch &amp; Multi-Sided Parameterization</span><span class="lang lang--zh">多片与多边参数化</span></h2>
    <p class="lang lang--en">Complex domains can rarely be mapped from a single square. I construct <strong>multi-patch</strong> and <strong>multi-sided</strong> parameterizations with consistent interfaces, including boundary parameter matching with Schwarz–Christoffel tools, to assemble reliable IGA models of intricate geometries.</p>
    <p class="lang lang--zh">复杂区域很难由单个正方形映射得到。我构造具有一致交界的<strong>多片</strong>与<strong>多边</strong>参数化，并结合 Schwarz–Christoffel 工具进行边界参数匹配，从而拼装出复杂几何的可靠 IGA 模型。</p>
    <p class="research-item__links"><strong>↳</strong> <a href="https://doi.org/10.1016/j.camwa.2024.03.001" target="_blank">CAMWA 2024</a> · <a href="https://link.springer.com/article/10.1007/s11424-020-9370-y" target="_blank">JSSC 2021</a> · <a href="https://www.sciencedirect.com/science/article/pii/S0167839622000012" target="_blank">CAGD 2022</a> · <a href="https://link.springer.com/article/10.1007/s11424-022-1293-3" target="_blank">JSSC 2023</a> · <a href="https://doi.org/10.4208/jcm.2301-m2022-0116" target="_blank">JCM 2024</a> · <a href="https://doi.org/10.1016/j.cad.2024.103731" target="_blank">CAD 2024</a></p>
  </div>
</div>

<div id="solvers" class="research-item research-item--reverse">
  <figure class="research-item__fig">
    <img src="/images/research/research-solver.jpg" alt="Residual convergence of preconditioned Anderson acceleration versus Newton iteration for a parameterization PDE">
    <figcaption><span class="lang lang--en">Residual convergence: preconditioned Anderson acceleration vs. Newton</span><span class="lang lang--zh">残差收敛：预处理 Anderson 加速 vs Newton 迭代</span></figcaption>
  </figure>
  <div class="research-item__body">
    <h2><span class="lang lang--en">Fast Solvers — Preconditioned Anderson Acceleration</span><span class="lang lang--zh">快速求解器 —— 预处理 Anderson 加速</span></h2>
    <p class="lang lang--en">The nonlinear PDEs behind high-quality parameterization can be slow and fragile to solve with Newton-type iterations. I introduced a <strong>preconditioned Anderson acceleration</strong> framework — with diagonal, block-diagonal and full-Jacobian preconditioners and a delayed-update strategy — that converges far faster and more robustly while avoiding expensive Newton solves.</p>
    <p class="lang lang--zh">高质量参数化背后的非线性 PDE 用 Newton 类迭代求解往往又慢又脆弱。我提出了一套<strong>预处理 Anderson 加速</strong>框架（含对角、块对角、全 Jacobian 预处理及延迟更新策略），在避免昂贵 Newton 求解的同时收敛更快、更稳健。</p>
    <p class="research-item__links"><strong>↳</strong> <a href="https://www.sciencedirect.com/science/article/pii/S0167839623000237" target="_blank">CAGD 2023 (GMP Best Paper)</a></p>
  </div>
</div>

<div id="twin-screw" class="research-item">
  <figure class="research-item__fig">
    <video data-autoplay loop muted playsinline preload="none" poster="/videos/research-twinscrew-mesh.jpg" aria-label="SplineMesh structured mesh of a twin-screw rotor pair in SCORG, coloured by orthogonality, shown for successive rotor positions">
      <source src="/videos/research-twinscrew-mesh.mp4" type="video/mp4">
    </video>
    <video data-autoplay loop muted playsinline preload="none" poster="/videos/research-twinscrew-cfd.jpg" aria-label="Transient CFD simulation of an oil-injected twin-screw compressor: pressure on the rotors and oil volume fraction over three revolutions">
      <source src="/videos/research-twinscrew-cfd.mp4" type="video/mp4">
    </video>
    <figcaption><span class="lang lang--en">SplineMesh rotor mesh in SCORG™, coloured by orthogonality, at every rotor position (top); transient CFD of an oil-injected screw compressor on this mesh: pressure and oil distribution (bottom)</span><span class="lang lang--zh">SCORG™ 中由 SplineMesh 生成的转子网格在各转子位置下的正交性分布（上）；基于该网格的喷油螺杆压缩机瞬态 CFD：压力与油相分布（下）</span></figcaption>
  </figure>
  <div class="research-item__body">
    <h2><span class="lang lang--en">Industrial Structured Meshing for Twin-Screw Machines</span><span class="lang lang--zh">双螺杆机械的工业结构化网格生成</span></h2>
    <p class="lang lang--en">With industry, I generate <strong>fast, robust structured spline meshes</strong> for the intermeshing rotors of twin-screw compressors and expanders — geometry that deforms continuously as the rotors turn. This work received the <strong>ICSM 2024 Best Paper Award</strong> and underpins the <strong>SplineMesh / SCORG™</strong> toolchain, whose meshes drive transient CFD of complete machines such as oil-injected screw compressors.</p>
    <p class="lang lang--zh">我与工业界合作，为双螺杆压缩机/膨胀机相互啮合的转子（随转动连续变形的几何）生成<strong>快速、稳健的结构化样条网格</strong>。该工作获 <strong>ICSM 2024 最佳论文奖</strong>，并支撑 <strong>SplineMesh / SCORG™</strong> 工具链，其网格用于喷油螺杆压缩机等整机的瞬态 CFD 仿真。</p>
    <p class="research-item__links"><strong>↳</strong> <a href="https://iopscience.iop.org/article/10.1088/1757-899X/1322/1/012014" target="_blank">ICSM 2024</a> · <a href="https://doi.org/10.1007/s00366-024-02020-z" target="_blank">Engineering with Computers 2024</a></p>
  </div>
</div>

<div id="additive-manufacturing" class="research-item research-item--reverse">
  <figure class="research-item__fig">
    <img src="/images/research/research-barrier-patch.png" alt="Analysis-suitable structured B-spline mesh (parameterization) of the additive manufacturing part">
    <video data-autoplay loop muted playsinline preload="none" poster="/videos/research-am.jpg" aria-label="Semi-analytical isogeometric thermal simulation of a metal additive-manufacturing part (temperature field over time)">
      <source src="/videos/research-am.mp4" type="video/mp4">
    </video>
    <figcaption><span class="lang lang--en">Analysis-suitable spline mesh of the part (top) and its semi-analytical IGA thermal field (bottom)</span><span class="lang lang--zh">零件的分析适用样条网格（上）与其半解析 IGA 温度场（下）</span></figcaption>
  </figure>
  <div class="research-item__body">
    <h2><span class="lang lang--en">Metal Additive Manufacturing</span><span class="lang lang--zh">金属增材制造</span></h2>
    <p class="lang lang--en">Thermal modeling of <strong>laser powder bed fusion (LPBF)</strong> is dominated by steep, fast-moving gradients that conventional FEM resolves only at prohibitive cost. I work on a <strong>semi-analytical isogeometric</strong> framework that splits the temperature field into an analytical point-source solution and a spline-based correction enforcing the boundary conditions — giving accurate part-scale thermal histories on complex CAD geometries with large speed-ups (up to 258×) over conventional FEM.</p>
    <p class="lang lang--zh">激光粉末床熔融（<strong>LPBF</strong>）的热建模充满陡峭、快速移动的温度梯度，传统有限元只能以高昂代价求解。我参与的<strong>半解析等几何</strong>框架将温度场分解为解析点源解与基于样条、施加边界条件的修正场——在复杂 CAD 几何上给出准确的零件级热历史，并较传统有限元最高提速 258 倍。</p>
    <p class="research-item__links"><strong>↳</strong> <a href="https://doi.org/10.1016/j.cma.2026.118992" target="_blank">CMAME 2026</a> · <a href="https://doi.org/10.1016/j.ijheatmasstransfer.2025.127059" target="_blank">Int. J. Heat &amp; Mass Transfer 2025</a></p>
  </div>
</div>

<div id="fsi" class="research-item">
  <figure class="research-item__fig">
    <video data-autoplay loop muted playsinline preload="none" poster="/videos/research-fsi-turek.jpg" aria-label="Turek–Hron fluid–structure interaction benchmark: an elastic flag behind a cylinder flutters in the shedding wake; flow speed with streamlines and flag-tip deflection over time">
      <source src="/videos/research-fsi-turek.mp4" type="video/mp4">
    </video>
    <figcaption><span class="lang lang--en">Turek–Hron FSI benchmark: flag flutter driven by the shedding wake, with the flag-tip deflection over time</span><span class="lang lang--zh">Turek–Hron 流固耦合算例：脱落涡驱动的弹性薄片颤振及其尖端位移历程</span></figcaption>
  </figure>
  <div class="research-item__body">
    <h2><span class="lang lang--en">Large-Deformation Fluid–Structure Interaction</span><span class="lang lang--zh">大变形流固耦合</span></h2>
    <p class="lang lang--en">Body-fitted FSI breaks down when the mesh distorts under large structural motion. We recast mesh motion as a <strong>sequence of domain parameterization problems</strong>: at every time step the fluid domain is re-parameterized from the current interface geometry, with a barrier function guaranteeing a strictly positive Jacobian, a tangential-slip reparameterization for unlimited rotation, and a constant-preserving transfer of the solution between parameterizations. The result is a <strong>parameterization-driven ALE</strong> method that runs long, large-rotation simulations without remeshing.</p>
    <p class="lang lang--zh">当结构发生大位移时，贴体流固耦合往往因网格畸变而失效。我们将网格运动重新表述为<strong>一系列区域参数化问题</strong>：每个时间步都由当前交界面几何重新参数化流体区域，用障碍函数保证 Jacobian 严格为正，用切向滑移重参数化处理无限累积转动，并在相邻参数化之间做保常数的解传递。由此得到的<strong>参数化驱动 ALE</strong> 方法无需重新划分网格即可完成长时间、大转动仿真。</p>
    <p class="research-item__links"><strong>↳</strong> <a href="https://doi.org/10.1016/j.cma.2026.119358" target="_blank">CMAME 2027</a> · <a href="https://arxiv.org/abs/2604.27537" target="_blank">arXiv</a></p>
  </div>
</div>

<div id="lbm" class="research-item research-item--reverse">
  <figure class="research-item__fig">
    <img src="/images/research/research-lbm.jpg" alt="Body-fitted O-grid around a NACA0012 airfoil and the vorticity field computed with the isogeometric lattice Boltzmann method">
    <video data-autoplay loop muted playsinline preload="none" poster="/videos/research-fsi-mokwall.jpg" aria-label="Mok-wall FSI lid-driven cavity computed with IGA-LBM: the flexible bottom deflects under the pulsating flow, and its midpoint deflection is compared with reference solutions">
      <source src="/videos/research-fsi-mokwall.mp4" type="video/mp4">
    </video>
    <figcaption><span class="lang lang--en">NACA0012 at Re = 500: body-fitted grid and vorticity (top). Moving boundaries: lid-driven cavity with a flexible bottom, IGA-LBM against the reference solutions of Mok, Valdés and Kratos (bottom)</span><span class="lang lang--zh">NACA0012（Re = 500）：贴体网格与涡量场（上）。动边界：带柔性底面的方腔驱动流，IGA-LBM 与 Mok、Valdés、Kratos 参考解对比（下）</span></figcaption>
  </figure>
  <div class="research-item__body">
    <h2><span class="lang lang--en">Isogeometric Lattice Boltzmann Method (IGA-LBM)</span><span class="lang lang--zh">等几何格子 Boltzmann 方法（IGA-LBM）</span></h2>
    <p class="lang lang--en">The lattice Boltzmann method is fast and scalable, but its Cartesian lattice turns every curved wall into a staircase. <strong>IGA-LBM</strong> keeps the kinetic solver and replaces the lattice with a <strong>body-fitted spline discretization on the CAD-exact geometry</strong>, so that high-order accuracy holds right up to the wall. It is validated on Taylor–Green vortex, lid-driven cavity and NACA0012 flows, with first extensions to 3D and to moving boundaries.</p>
    <p class="lang lang--zh">格子 Boltzmann 方法快速且易于并行，但其笛卡尔格子会把所有曲壁面变成阶梯。<strong>IGA-LBM</strong> 保留动理学求解器，将格子替换为<strong>CAD 精确几何上的贴体样条离散</strong>，使高阶精度一直保持到壁面。该方法已在 Taylor–Green 涡、方腔驱动流和 NACA0012 绕流上得到验证，并初步拓展到三维与动边界问题。</p>
    <p class="research-item__links"><strong>↳</strong> <a href="https://arxiv.org/abs/2509.11427" target="_blank">arXiv 2025</a> · <a href="/talks/2026-07-19-wccm-Munich"><span class="lang lang--en">WCCM-ECCOMAS 2026 talk</span><span class="lang lang--zh">WCCM-ECCOMAS 2026 报告</span></a></p>
  </div>
</div>

<div id="dtatools" class="research-item">
  <figure class="research-item__fig">
    <img src="/images/research/research-dtatools.jpg" alt="DTATools optimization workspace showing a topology-optimized pillow block">
    <figcaption><span class="lang lang--en">DTATools: design → simulate → optimize → redesign → re-analyze</span><span class="lang lang--zh">DTATools：设计 → 仿真 → 优化 → 重构 → 再分析</span></figcaption>
  </figure>
  <div class="research-item__body">
    <h2><span class="lang lang--en">DTATools — Closing the Design-Through-Analysis Loop</span><span class="lang lang--zh">DTATools —— 打通设计—分析闭环</span></h2>
    <p class="lang lang--en">The methods above only pay off when they work together. <strong>DTATools</strong> (Design-Through-Analysis Tools) is the software platform in which I integrate them: one spline model is designed, analysed, optimized, <strong>rebuilt as a watertight CAD solid</strong> and analysed again, without a mesh-conversion step in between. It is also where the open questions show up most clearly — trimmed solids, models without an interior, and the step from an optimized shape back to CAD.</p>
    <p class="lang lang--zh">上述方法只有协同工作才能真正发挥作用。<strong>DTATools</strong>（Design-Through-Analysis Tools）是我用来集成这些方法的软件平台：同一个样条模型依次经过设计、分析、优化、<strong>重建为水密 CAD 实体</strong>并再次分析，中间无需任何网格转换。它也最清楚地暴露出尚未解决的问题——裁剪实体、只有边界没有内部的模型，以及从优化形状回到 CAD 这一步。</p>
    <p class="research-item__links"><strong>↳</strong> <a href="/software/dtatools/"><span class="lang lang--en">Project page</span><span class="lang lang--zh">项目主页</span></a> · <a href="/talks/2026-10-19-dlut-Dalian"><span class="lang lang--en">Talk (Dalian, 2026)</span><span class="lang lang--zh">报告（大连，2026）</span></a></p>
  </div>
</div>

<h2 id="agenda"><span class="lang lang--en">Research Agenda: the Next 3–5 Years</span><span class="lang lang--zh">研究规划：未来 3–5 年</span></h2>
<div class="lang lang--en" markdown="1">

1. **Analysis-suitable models for real CAD.** Industrial B-rep models are trimmed, multi-patch and often describe only the boundary. I want to make the step from such a model to a volumetric, analysis-suitable spline model automatic and *certified*: guaranteed injectivity, quality measures that reflect the analysis rather than the geometry alone, and robust constructions for complex topology in 3D.
2. **Geometry-exact solvers for moving-domain multiphysics.** Building on the parameterization-driven ALE method and IGA-LBM, I aim at long-running fluid–structure and thermo-mechanical simulations on CAD-exact, moving geometries — with matrix-free and GPU implementations that make them competitive at industrial scale.
3. **Differentiable and learned simulation.** Because geometry and solution share one spline representation, the solvers can be differentiated with respect to shape and boundary data. I will extend discrete adjoints to the kinetic and moving-domain solvers and use them for shape optimization and for inferring geometry from measurements. Learned models enter where they can be checked against the solver, as surrogates trained with adjoint gradients and kept in the loop with the solver, as neural operators whose outputs carry validity certificates, and as language-model assistants that set up simulations as validated data rather than code.
4. **A closed design–analysis–optimization loop.** Optimization results should return to CAD as editable, watertight models rather than as triangle meshes. DTATools is the vehicle for this: it turns the methods into a workflow that engineers can use, and each industrial case (screw machines, additive manufacturing) feeds new mathematical questions back into the research.

</div>
<div class="lang lang--zh" markdown="1">

1. **面向真实 CAD 的分析适用模型。** 工业 B-rep 模型带裁剪、由多片组成，且往往只描述边界。我希望让“从这类模型到体参数化的分析适用样条模型”这一步自动化并且*可认证*：单射性有保证，质量度量反映的是分析需求而不仅是几何本身，并能稳健处理三维复杂拓扑。
2. **面向动区域多物理场的几何精确求解器。** 在参数化驱动 ALE 方法与 IGA-LBM 的基础上，目标是在 CAD 精确的运动几何上进行长时间的流固耦合与热—力耦合仿真，并通过无矩阵与 GPU 实现使其在工业规模上具有竞争力。
3. **可微与学习型仿真。** 几何与解共用同一套样条表示，因此求解器可以对形状和边界数据求导。我计划把离散伴随拓展到动理学求解器和动区域求解器，用于形状优化以及从测量数据反推几何。学习模型只用在能够由求解器检验的地方，包括用伴随梯度训练、并与求解器一起迭代的代理模型，输出带有有效性证书的神经算子，以及以经过校验的数据而不是代码来设置仿真的大语言模型助手。
4. **闭合的设计—分析—优化回路。** 优化结果应当以可编辑、水密的 CAD 模型而不是三角网格的形式回到设计端。DTATools 是实现这一目标的载体：它把方法变成工程师可用的流程，而每个工业案例（螺杆机械、增材制造）又会反过来提出新的数学问题。

</div>

<h2 id="projects"><span class="lang lang--en">Projects, Supervision and Teaching</span><span class="lang lang--zh">项目、学生指导与教学</span></h2>
<div class="lang lang--en" markdown="1">

**Projects and funding**

- **01/2024 – 12/2026**: Advanced Geometric Modelling and Simulation Techniques for Complex Engineering Systems. TU Delft; Postdoctoral Advisor: Assoc. Prof. Matthias Möller. *Role*: Postdoctoral researcher.
- **10/2021 – 10/2023**: PDE-Based Parameterization Method for Isogeometric Analysis and Its Application in Twin-Screw Rotary Compressors. China Scholarship Council (CSC). *Role*: PI.
- **01/2021 – 12/2024**: Theoretical Study and Application of Parametric Surfaces/Volumes in Isogeometric Analysis. National Natural Science Foundation of China (NSFC), General Program. *Role*: Participant.
- **Industrial collaboration**: SplineMesh, spline-based structured meshing for twin-screw machines, integrated into the commercial SCORG™ toolchain.

**Supervision**

- Supervision and co-supervision of Ph.D. and Master's research in IGA and spline geometry, on semi-analytical IGA for thermal and process simulation in metal additive manufacturing, multi-sided parameterization, extended IGA, and spline approximation. Several of these projects have led to joint journal papers — see [Publications](/publications/).

**Teaching**

- Co-developer and lecturer of the graduate course [Isogeometric Analysis](/teaching/2026-iga/) at TU Delft (2026), jointly with Assoc. Prof. Matthias Möller (TU Delft) and Prof. Stefanie Elgeti (TU Wien). More under [Teaching](/teaching/).

</div>
<div class="lang lang--zh" markdown="1">

**项目与经费**

- **2024.01 – 2026.12**：复杂工程系统的先进几何建模与仿真技术。代尔夫特理工大学；博士后合作导师：Matthias Möller 副教授。*角色*：博士后研究员。
- **2021.10 – 2023.10**：基于 PDE 的等几何分析参数化方法及其在双螺杆旋转压缩机中的应用。国家留学基金委（CSC）。*角色*：负责人（PI）。
- **2021.01 – 2024.12**：参数曲面/体的理论及其在等几何分析中的应用研究。国家自然科学基金面上项目。*角色*：参与。
- **工业合作**：SplineMesh——面向双螺杆机械的基于样条的结构化网格生成，已集成到商业 SCORG™ 工具链。

**学生指导**

- 指导/协助指导 IGA 与样条几何方向的博士及硕士研究，课题包括金属增材制造热/过程仿真的半解析 IGA、多边参数化、扩展 IGA 和样条逼近。其中多个课题已形成合作期刊论文，见[论文成果](/publications/)。

**教学**

- 代尔夫特理工大学研究生课程[《等几何分析》](/teaching/2026-iga/)（2026 年）的共同开发者与讲师，与 Matthias Möller 副教授（TU Delft）和 Stefanie Elgeti 教授（TU Wien）合作。更多内容见[教学](/teaching/)。

</div>

<p style="margin-top:1.6em;">
  <a href="/publications/"><span class="lang lang--en">→ See all publications</span><span class="lang lang--zh">→ 查看全部论文成果</span></a>
</p>
