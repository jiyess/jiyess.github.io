---
layout: archive
title: "CV"
title_zh: "简历"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

<div class="lang lang--en" markdown="1">
My full [academic CV](/files/pdf/Ye_Ji_CV.pdf) is available here!
</div>
<div class="lang lang--zh" markdown="1">
完整的[学术简历（PDF）](/files/pdf/Ye_Ji_CV.pdf)可在此下载。
</div>

<p style="color:#888; font-size:0.9em;"><span class="lang lang--en">Web version last updated: {{ site.time | date: "%B %Y" }}</span><span class="lang lang--zh">网页版最后更新：{{ site.time | date: "%Y 年 %m 月" }}</span></p>

## <span class="lang lang--en">Research Profile</span><span class="lang lang--zh">研究概况</span>

<div class="lang lang--en" markdown="1">
My research tackles a fundamental bottleneck in the design-through-analysis pipeline: turning a CAD model into a discretization that is geometrically faithful, mathematically well-posed, and fast to solve. Working at the interface of **computer-aided design (CAD)** and **computer-aided engineering (CAE)**, I develop **isogeometric analysis (IGA)** methods — provably injective and regular parameterizations, PDE-based construction, and accelerated solvers — that keep geometry, discretization, and simulation consistent throughout. This work has moved from theory into practice: it now underpins industrial-grade structured meshing for twin-screw compressors, semi-analytical thermal simulation for metal additive manufacturing, and isogeometric formulations of physics solvers such as the lattice Boltzmann method and large-deformation fluid–structure interaction. I integrate these methods in [**DTATools**](/software/dtatools/), an isogeometric CAD–CAE platform that carries one spline model from design through simulation and optimization back to CAD.
</div>
<div class="lang lang--zh" markdown="1">
我的研究致力于解决从设计到仿真全流程中的一个关键瓶颈：如何将 CAD 几何模型转化为既忠实还原几何本身、数学上适定，又能快速求解的离散化表示。立足于**计算机辅助设计（CAD）**与**计算机辅助工程（CAE）**的交叉领域，我发展**等几何分析（IGA）**方法——包括可证明单射性与正则性的参数化、基于 PDE 的构造以及求解器加速——使几何、离散化与仿真分析在全流程中保持一致。这些方法已经从理论走向工程实践：目前已应用于双螺杆压缩机的工业级结构化网格生成、金属增材制造的半解析热仿真，以及物理求解器的等几何格式，例如格子玻尔兹曼方法和大变形流固耦合。我将这些方法集成于等几何 CAD–CAE 一体化平台 [**DTATools**](/software/dtatools/)，使同一个样条模型贯穿设计、仿真、优化并回到 CAD。
</div>

## <span class="lang lang--en">Research Highlights</span><span class="lang lang--zh">研究亮点</span>

<div class="lang lang--en" markdown="1">

- **Analysis-suitable parameterization for IGA:** optimization-based and PDE-based volumetric constructions with quality control for complex domains.
- **Geometry-to-simulation pipelines:** boundary parameter matching (incl. Schwarz–Christoffel tools) and multi-sided domain parameterizations enabling reliable IGA workflows.
- **Solver acceleration:** preconditioned Anderson acceleration to improve efficiency and robustness of parameterization PDE solvers.
- **Industrial-grade spline meshing:** spline-based structured mesh generation for screw-machine simulations (**SplineMesh / SCORG™**).
- **Integrated design-through-analysis (DTATools):** lead developer of an isogeometric CAD–CAE platform closing the loop design → simulate → optimize → redesign → re-analyze on a single spline model: immersed and body-fitted analysis without mesh conversion, topology/shape optimization, and reconstruction of optimized parts as watertight CAD solids (STEP/IGES).
- **Extending IGA beyond structural/thermal analysis:** a parameterization-driven arbitrary Lagrangian–Eulerian method for large-deformation fluid–structure interaction (CMAME 2027), and an isogeometric lattice Boltzmann method (IGA-LBM) for body-fitted, CAD-exact fluid simulation on curved geometries (presented at WCCM-ECCOMAS 2026).

</div>
<div class="lang lang--zh" markdown="1">

- **面向 IGA 的分析适用参数化：** 基于优化与基于 PDE 的体参数化构造，对复杂区域进行质量控制。
- **几何到仿真的流程：** 边界参数匹配（含 Schwarz–Christoffel 工具）与多边区域参数化，支撑可靠的 IGA 工作流。
- **求解器加速：** 预处理 Anderson 加速，提升参数化 PDE 求解器的效率与稳健性。
- **工业级样条网格生成：** 面向螺杆机械仿真的基于样条的结构化网格生成（**SplineMesh / SCORG™**）。
- **设计—分析一体化（DTATools）：** 等几何 CAD–CAE 一体化平台的主开发者，在同一个样条模型上打通“设计 → 仿真 → 优化 → 重构 → 再分析”闭环：无需网格转换的浸入式与贴体分析、拓扑/形状优化，以及将优化结果重建为水密 CAD 实体（STEP/IGES）。
- **将等几何分析拓展至结构/热分析之外：** 面向大变形流固耦合的参数化驱动任意拉格朗日–欧拉方法（CMAME 2027），以及面向曲面几何、CAD 精确贴体网格流体仿真的等几何格子玻尔兹曼方法（IGA-LBM）（已在 WCCM-ECCOMAS 2026 报告）。

</div>

## <span class="lang lang--en">Academic Positions</span><span class="lang lang--zh">学术任职</span>

<div class="lang lang--en" markdown="1">

- **01/2024 – Present**: Postdoctoral Researcher, Department of Applied Mathematics (Numerical Analysis), Delft University of Technology, The Netherlands. Postdoctoral Advisor: Assoc. Prof. Matthias Möller.

</div>
<div class="lang lang--zh" markdown="1">

- **2024.01 – 至今**：博士后研究员，应用数学系（数值分析），代尔夫特理工大学，荷兰。博士后合作导师：Matthias Möller 副教授。

</div>

## <span class="lang lang--en">Education</span><span class="lang lang--zh">教育背景</span>

<div class="lang lang--en" markdown="1">

- **2019 – 2023**: Ph.D. Mathematics, School of Mathematical Sciences, Dalian University of Technology, China.
- **2017 – 2019**: M.Sc. Mathematics, School of Mathematical Sciences, Dalian University of Technology, China.
- **2013 – 2017**: B.Sc. Mathematics, School of Mathematical Sciences, Dalian University of Technology, China.

</div>
<div class="lang lang--zh" markdown="1">

- **2019 – 2023**：理学博士（数学），数学科学学院，大连理工大学，中国。
- **2017 – 2019**：理学硕士（数学），数学科学学院，大连理工大学，中国。
- **2013 – 2017**：理学学士（数学），数学科学学院，大连理工大学，中国。

</div>

## <span class="lang lang--en">Additional Research Experience</span><span class="lang lang--zh">其他研究经历</span>

<div class="lang lang--en" markdown="1">

- **10/2021 – 12/2023**: Visiting Ph.D. Researcher, Department of Applied Mathematics (Numerical Analysis), Delft University of Technology, The Netherlands.

</div>
<div class="lang lang--zh" markdown="1">

- **2021.10 – 2023.12**：联合培养博士研究生，应用数学系（数值分析），代尔夫特理工大学，荷兰。

</div>

## <span class="lang lang--en">Research Visits</span><span class="lang lang--zh">学术访问</span>

<div class="lang lang--en" markdown="1">

Each visit lasted about one week and included a talk.

- **10/2026**: School of Mathematical Sciences, Dalian University of Technology, China, with Matthias Möller and Jingya Li. Host: Prof. Chungang Zhu. Invited talk on isogeometric CAD–CAE integration with DTATools. [→ Talk](/talks/2026-10-19-dlut-Dalian)
- **04/2026**: AROMATH team, Inria Centre at Université Côte d'Azur, Sophia Antipolis, France. Host: Dr. Angelos Mantzaflaris. Exchange on adaptive isogeometric analysis, spline technologies and numerical simulation. [→ Talk](/talks/2026-04-15-inria-Sophia-Antipolis)
- **10/2025**: Team Lightweight Design, Institute of Lightweight Design and Structural Biomechanics, TU Wien, Vienna, Austria. Host: Prof. Stefanie Elgeti. We later co-taught the graduate course [Isogeometric Analysis](/teaching/2026-iga/) at TU Delft (2026). [→ Talk](/talks/2025-10-21-tuwien-Vienna)
- **10/2025**: Johann Radon Institute for Computational and Applied Mathematics (RICAM), Austrian Academy of Sciences, Linz, Austria: Special Semester 2025 on Computational Methods for Electric Machines, workshop "Advances in Isogeometric Analysis". [→ Talk](/talks/2025-10-16-ricam-Linz)
- **10/2025**: School of Mathematical Sciences, Dalian University of Technology, China, at the invitation of the School. [→ Talk](/talks/2025-10-31-dlut-Dalian)
- **04/2024**: University of Florence, Italy. Host: Prof. Carlotta Giannelli. [→ Talk](/talks/2024-04-16-unifi-Florence)
- **10/2022**: School of Mathematics and Statistics, Nanjing University of Science and Technology, China. Host: Prof. Meng Wu. [→ Talk](/talks/2022-10-25-njust-Nanjing)

</div>
<div class="lang lang--zh" markdown="1">

每次访问约一周，并作学术报告。

- **2026.10**：大连理工大学数学科学学院，中国，与 Matthias Möller、李菁雅同行。邀请人：朱春钢教授。特邀报告：基于 DTATools 的等几何 CAD–CAE 一体化。[→ 报告](/talks/2026-10-19-dlut-Dalian)
- **2026.04**：蔚蓝海岸大学 Inria 中心 AROMATH 团队，法国 Sophia Antipolis。邀请人：Angelos Mantzaflaris 博士。就自适应等几何分析、样条技术与数值仿真展开交流。[→ 报告](/talks/2026-04-15-inria-Sophia-Antipolis)
- **2025.10**：维也纳工业大学（TU Wien）轻量化与结构生物力学研究所 Team Lightweight Design 课题组，奥地利维也纳。邀请人：Stefanie Elgeti 教授。此后我们在代尔夫特理工大学合作讲授研究生课程[《等几何分析》](/teaching/2026-iga/)（2026 年）。[→ 报告](/talks/2025-10-21-tuwien-Vienna)
- **2025.10**：奥地利科学院约翰·拉东计算与应用数学研究所（RICAM），奥地利林茨：2025 年“电机计算方法”特别学期，“Advances in Isogeometric Analysis”研讨会。[→ 报告](/talks/2025-10-16-ricam-Linz)
- **2025.10**：大连理工大学数学科学学院，中国，应学院邀请。[→ 报告](/talks/2025-10-31-dlut-Dalian)
- **2024.04**：佛罗伦萨大学，意大利。邀请人：Carlotta Giannelli 教授。[→ 报告](/talks/2024-04-16-unifi-Florence)
- **2022.10**：南京理工大学数学与统计学院，中国。邀请人：吴梦教授。[→ 报告](/talks/2022-10-25-njust-Nanjing)

</div>

## <span class="lang lang--en">Research Software and Infrastructure</span><span class="lang lang--zh">科研软件与基础设施</span>

<div class="lang lang--en" markdown="1">

- **[DTATools](/software/dtatools/) (Design-Through-Analysis Tools):** lead developer of an integrated isogeometric CAD–CAE platform covering spline/CAD modelling, immersed and body-fitted analysis (structures and incompressible flow), topology and shape optimization, and CAD reconstruction with STEP/IGES export; built on G+Smo.
- **G+Smo (Geometry + Simulation Modules, https://github.com/gismo/gismo):** member of the core development team of the open-source C++ IGA library, supporting geometry processing, discretization, and simulation workflows.
- **SplineMesh / SCORG™:** lead developer of spline-based structured mesh generation modules for industrial modeling (screw machines), focusing on robustness, quality, and integration with simulation pipelines.

</div>
<div class="lang lang--zh" markdown="1">

- **[DTATools](/software/dtatools/)（Design-Through-Analysis Tools）：** 等几何 CAD–CAE 一体化平台的主开发者，涵盖样条/CAD 建模、浸入式与贴体分析（结构与不可压缩流动）、拓扑与形状优化，以及带 STEP/IGES 导出的 CAD 重建；构建于 G+Smo 之上。
- **G+Smo（Geometry + Simulation Modules, https://github.com/gismo/gismo）：** 开源 C++ 等几何分析库核心开发团队成员，支持几何处理、离散化与仿真工作流。
- **SplineMesh / SCORG™：** 面向工业建模（螺杆机械）的基于样条的结构化网格生成模块主开发者，聚焦稳健性、网格质量及与仿真流程的集成。

</div>

## <span class="lang lang--en">Recent Projects</span><span class="lang lang--zh">近期项目</span>

<div class="lang lang--en" markdown="1">

- **01/2024 – 12/2026**: Advanced Geometric Modelling and Simulation Techniques for Complex Engineering Systems. TU Delft; Postdoctoral Advisor: Assoc. Prof. Matthias Möller. *Role*: Postdoctoral researcher.
- **10/2021 – 10/2023**: PDE-Based Parameterization Method for Isogeometric Analysis and Its Application in Twin-Screw Rotary Compressors. China Scholarship Council (CSC). *Role*: PI.
- **01/2021 – 12/2024**: Theoretical Study and Application of Parametric Surfaces/Volumes in Isogeometric Analysis. National Natural Science Foundation of China (NSFC), General Program. *Role*: Participant.
- **01/2017 – 12/2020**: Geometric Properties of Parametric Curves and Surfaces. National Natural Science Foundation of China (NSFC), General Program. *Role*: Participant.

</div>
<div class="lang lang--zh" markdown="1">

- **2024.01 – 2026.12**：复杂工程系统的先进几何建模与仿真技术。代尔夫特理工大学；博士后合作导师：Matthias Möller 副教授。*角色*：博士后研究员。
- **2021.10 – 2023.10**：基于 PDE 的等几何分析参数化方法及其在双螺杆旋转压缩机中的应用。国家留学基金委（CSC）。*角色*：负责人（PI）。
- **2021.01 – 2024.12**：参数曲面/体的理论及其在等几何分析中的应用研究。国家自然科学基金委员会，面上项目。*角色*：参与。
- **2017.01 – 2020.12**：参数曲线曲面的几何性质研究。国家自然科学基金委员会，面上项目。*角色*：参与。

</div>

## <span class="lang lang--en">Teaching, Mentoring, and Supervision</span><span class="lang lang--zh">教学、指导与培养</span>

<div class="lang lang--en" markdown="1">

- **Lecturer:** Co-developer and lecturer of a graduate special course on **Isogeometric Analysis** at TU Delft (Q3–Q4 2026), jointly prepared with Assoc. Prof. Matthias Möller (TU Delft) and Prof. Stefanie Elgeti (TU Wien).
- **Tutorial:** Author of an open, bilingual (English/Chinese) hands-on [JAX tutorial](/teaching/jax/) (40 executed Jupyter notebooks, from basics to advanced topics).
- **Supervision:** Supervision/co-supervision of Ph.D. and Master's research in IGA and spline geometry (e.g., semi-analytical IGA for thermal/process simulation in metal additive manufacturing; multi-sided parameterization; extended IGA; spline approximation).

</div>
<div class="lang lang--zh" markdown="1">

- **授课：** 代尔夫特理工大学研究生专题课程**《等几何分析》**的共同开发者与讲师（2026 年 Q3–Q4），与 Matthias Möller 副教授（TU Delft）和 Stefanie Elgeti 教授（TU Wien）共同筹备。
- **教程：** 撰写并公开了中英双语的 [JAX 实践教程](/teaching/jax/)（40 个已完整运行的 Jupyter notebook，从入门到进阶）。
- **指导：** 指导/协助指导 IGA 与样条几何方向的博士及硕士研究（如金属增材制造热/过程仿真的半解析 IGA、多边参数化、扩展 IGA、样条逼近等）。

</div>

## <span class="lang lang--en">Service and Professional Activities</span><span class="lang lang--zh">学术服务与专业活动</span>

<div class="lang lang--en" markdown="1">

- **Refereeing:** About 60 manuscripts for more than 30 journals since 2023, including *Computer Methods in Applied Mechanics and Engineering*, *IEEE Transactions on Pattern Analysis and Machine Intelligence*, *Journal of Computational and Applied Mathematics*, *Computers & Structures*, *Computer-Aided Design*, *Computer Aided Geometric Design* and *Additive Manufacturing*. Conference reviewer for SMI 2025, ICSM 2026 and CSIAM GDC 2022.
- **2022 – Present:** Reviewer for **Mathematical Reviews**, American Mathematical Society.
- **2020 – Present:** Life member, China Society for Industrial and Applied Mathematics (CSIAM).

</div>
<div class="lang lang--zh" markdown="1">

- **审稿：** 2023 年起为 30 余种期刊审稿约 60 篇，包括 *Computer Methods in Applied Mechanics and Engineering*、*IEEE Transactions on Pattern Analysis and Machine Intelligence*、*Journal of Computational and Applied Mathematics*、*Computers & Structures*、*Computer-Aided Design*、*Computer Aided Geometric Design*、*Additive Manufacturing* 等。会议审稿：SMI 2025、ICSM 2026、CSIAM GDC 2022。
- **2022 – 至今：** 美国数学会《Mathematical Reviews》评论员。
- **2020 – 至今：** 中国工业与应用数学学会（CSIAM）终身会员。

</div>

## <span class="lang lang--en">Honors & Awards</span><span class="lang lang--zh">荣誉与奖项</span>

<div class="lang lang--en" markdown="1">

- **[11/2026]**: Best Poster Award – Presentation + Visualization at the Dutch Computational Science Day (DUCOMS 2026), Utrecht, Netherlands.
- **[07/2026]**: Conference Best Paper Award at CSIAM GDC 2026, Hohhot, China.
- **[07/2026]**: Conference Best Poster Award at CSIAM GDC 2026, Hohhot, China.
- **[08/2025]**: Conference Best Paper Award at CSIAM GDC 2025, Yantai, China.
- **[10/2024]**: Conference Best Paper Award at the International Conference on Screw Machines (ICSM 2024), Dortmund, Germany.
- **[12/2023]**: Outstanding Graduate of Liaoning Province (Class of 2024).
- **[07/2023]**: Conference Best Paper Award at GMP 2023, Genova, Italy.
- **[02/2023]**: Challenge Winner, Amazon Web Services Challenge at SIAM Hackathon 2023, Amsterdam, the Netherlands.
- **[11/2022]**: Academic Star Award (Nomination), Dalian University of Technology (DUT).
- **[10/2022]**: First-Prize Ph.D. Scholarship, Dalian University of Technology (DUT).
- **[10/2022]**: National Scholarship (Ph.D.), Ministry of Education of the People's Republic of China.
- **[09/2022]**: Top Ten Students, School of Mathematical Sciences, Dalian University of Technology (DUT).
- **[09/2021]**: Individual Award for Science and Technology Innovation, Dalian University of Technology (DUT).
- **[05/2021]**: Conference Best Paper Award at CAD/Graphics 2021, Xi'an, China.
- **[12/2020]**: Excellent Student Leader Award, Dalian University of Technology (DUT).
- **[12/2020]**: Glodon-DUT Scholarship, Second Prize, Glodon Company Limited & DUT.
- **[10/2020]**: Outstanding Graduate Student Award, Dalian University of Technology (DUT).
- **[10/2020]**: First-Prize Ph.D. Scholarship, Dalian University of Technology (DUT).
- **[06/2017]**: Outstanding Graduate Award, Dalian University of Technology (DUT).
- **[11/2016]**: National Scholarship (Undergraduate), Ministry of Education of the People's Republic of China.

</div>
<div class="lang lang--zh" markdown="1">

- **[11/2026]**：荷兰计算科学日（DUCOMS 2026）最佳海报奖（Presentation + Visualization），荷兰乌得勒支。
- **[07/2026]**：CSIAM GDC 2026 会议最佳论文奖，中国呼和浩特。
- **[07/2026]**：CSIAM GDC 2026 会议最佳海报奖，中国呼和浩特。
- **[08/2025]**：CSIAM GDC 2025 会议最佳论文奖，中国烟台。
- **[10/2024]**：国际螺杆机械会议（ICSM 2024）最佳论文奖，德国多特蒙德。
- **[12/2023]**：2024 届辽宁省优秀毕业生。
- **[07/2023]**：GMP 2023 会议最佳论文奖，意大利热那亚。
- **[02/2023]**：SIAM Hackathon 2023 亚马逊云科技（AWS）挑战赛冠军，荷兰阿姆斯特丹。
- **[11/2022]**：大连理工大学“学术之星”提名奖。
- **[10/2022]**：大连理工大学博士研究生一等学业奖学金。
- **[10/2022]**：博士研究生国家奖学金（中华人民共和国教育部）。
- **[09/2022]**：大连理工大学数学科学学院“十佳学子”。
- **[09/2021]**：大连理工大学科技创新个人奖。
- **[05/2021]**：CAD/Graphics 2021 会议最佳论文奖，中国西安。
- **[12/2020]**：大连理工大学优秀学生干部。
- **[12/2020]**：广联达-大连理工大学奖学金二等奖（广联达科技有限公司 & DUT）。
- **[10/2020]**：大连理工大学优秀研究生。
- **[10/2020]**：大连理工大学博士研究生一等学业奖学金。
- **[06/2017]**：大连理工大学优秀毕业生。
- **[11/2016]**：本科生国家奖学金（中华人民共和国教育部）。

</div>
