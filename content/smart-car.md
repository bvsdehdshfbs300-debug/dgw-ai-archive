---
title: 智能搬运车｜视觉、运动与取放协同
description: 实拍截图与系统架构，介绍 STM32、树莓派视觉、麦轮底盘和取放机构如何完成多阶段搬运任务。
date: 2026-11-29
modified: 2026-11-29
tags:
  - 更多作品
  - 视觉与运动控制
  - 嵌入式系统
publish: true
---

<section class="carry-hero"><div><span class="field-kicker">地瓜丸 · 智能搬运车 / V36</span><p class="carry-lead">认出物料，走到位置，<br>再把每一次取放接起来。</p><p>一套由树莓派视觉、STM32 主控、麦轮底盘和取放机构组成的搬运系统。任务从三位颜色码开始，依次经过取料、装盘、粗加工放料与回收、暂存卸料和返回。</p><a href="#现场截图">先看现场截图 ↓</a></div><figure class="carry-shot"><a class="case-image-link gallery-full" href="assets/smart-car-20261129/01-overview.webp"><img src="assets/smart-car-20261129/01-overview.webp" alt="智能搬运车实拍：整车结构" width="720" height="406" loading="eager" decoding="async"></a><figcaption><strong>整车结构</strong><span>四轮底盘、升降立柱、相机、夹爪与三格车盘同框。</span></figcaption></figure></section>

<dl class="carry-facts"><div><dt>视觉与任务</dt><dd>树莓派 + STM32F407</dd></div><div><dt>移动与取放</dt><dd>麦轮 / 旋转 / 升降 / 夹爪</dd></div><div><dt>本次整理</dt><dd>V36 工程 + 实拍截帧</dd></div></dl>

## 现场截图

<p class="carry-caption">以下六张图来自提供的同一段 2 分 19 秒现场视频，按原始画幅提取。它们用于观察装置与动作，不据此推断拍摄时的固件版本或整场成绩。点击图片可以看完整原图。</p>
<div class="carry-gallery"><figure class="carry-shot"><a class="case-image-link gallery-full" href="assets/smart-car-20261129/01-overview.webp"><img src="assets/smart-car-20261129/01-overview.webp" alt="智能搬运车实拍：整车结构" width="720" height="406" loading="lazy" decoding="async"></a><figcaption><strong>整车结构</strong><span>四轮底盘、升降立柱、相机、夹爪与三格车盘同框。 视频约 00:48。</span></figcaption></figure><figure class="carry-shot"><a class="case-image-link gallery-full" href="assets/smart-car-20261129/02-loading.webp"><img src="assets/smart-car-20261129/02-loading.webp" alt="智能搬运车实拍：装盘过程" width="720" height="406" loading="lazy" decoding="async"></a><figcaption><strong>装盘过程</strong><span>视频中的红色物料已在车盘上，另一件物料位于取料区域。 视频约 00:12。</span></figcaption></figure><figure class="carry-shot"><a class="case-image-link gallery-full" href="assets/smart-car-20261129/03-alignment.webp"><img src="assets/smart-car-20261129/03-alignment.webp" alt="智能搬运车实拍：机构靠近目标" width="720" height="406" loading="lazy" decoding="async"></a><figcaption><strong>机构靠近目标</strong><span>夹爪与升降机构靠近场地物料，观察底盘和执行机构的配合。 视频约 01:12。</span></figcaption></figure><figure class="carry-shot"><a class="case-image-link gallery-full" href="assets/smart-car-20261129/04-placement.webp"><img src="assets/smart-car-20261129/04-placement.webp" alt="智能搬运车实拍：放置过程" width="720" height="406" loading="lazy" decoding="async"></a><figcaption><strong>放置过程</strong><span>红色物料位于场地圆环处，车盘上仍可见其他颜色物料。 视频约 01:24。</span></figcaption></figure><figure class="carry-shot"><a class="case-image-link gallery-full" href="assets/smart-car-20261129/05-gripper.webp"><img src="assets/smart-car-20261129/05-gripper.webp" alt="智能搬运车实拍：夹爪与升降动作" width="720" height="406" loading="lazy" decoding="async"></a><figcaption><strong>夹爪与升降动作</strong><span>蓝色物料位于夹爪附近，观察机构与车盘之间的相对位置。 视频约 01:48。</span></figcaption></figure><figure class="carry-shot"><a class="case-image-link gallery-full" href="assets/smart-car-20261129/06-loaded.webp"><img src="assets/smart-car-20261129/06-loaded.webp" alt="智能搬运车实拍：车盘与搬运状态" width="720" height="406" loading="lazy" decoding="async"></a><figcaption><strong>车盘与搬运状态</strong><span>三种颜色物料位于车盘，画面同时保留机构和底盘。 视频约 02:12。</span></figcaption></figure></div>

## 把识别、调度与执行分开

<figure class="case-figure"><a class="case-image-link gallery-full" href="assets/smart-car-20261129/architecture.svg"><picture><source media="(max-width:600px)" srcset="assets/smart-car-20261129/architecture-mobile.svg" width="640" height="1120"><img src="assets/smart-car-20261129/architecture.svg" alt="树莓派视觉、串口协议、STM32任务调度与执行机构的系统架构示意" width="1200" height="640" loading="lazy"></picture></a><figcaption>视觉给出目标与有效状态；主控决定当前动作，并管理机构和行驶之间的配合。</figcaption></figure>

<div class="carry-pair"><section><h3>视觉端：现在看到了什么</h3><p>处理颜色物料、候选位置和圆心。已知站位先停稳，再连续确认目标；区域或任务切换后丢弃旧结果。黑色圆环的归属结合主控站位，不能只凭黑环图像判断颜色。</p></section><section><h3>控制端：下一步该做什么</h3><p>把任务码、车槽、路线与取放动作组织成状态机。轮速与航向纠偏负责移动；升降、旋转和夹爪按动作条件推进。串口 ACK、心跳、超时和停止输入共同约束流程。</p></section></div>

## 一轮搬运，拆成六段

<ol class="carry-steps"><li><b>01 / 任务与准备</b><span>检查三位颜色任务码，确认视觉链路和机构初始状态。</span></li><li><b>02 / 原料取料</b><span>找到目标、停稳确认、微调对位，再抓取并分别装入三个车槽。</span></li><li><b>03 / 载料行驶</b><span>协调机械臂姿态与底盘移动，经过通道前往粗加工区域。</span></li><li><b>04 / 放置与回收</b><span>按任务码为颜色选圈，放料后记录位置，随后回到对应位置回收。</span></li><li><b>05 / 暂存卸料</b><span>沿外圈进入暂存区域，再按任务分配放入相应位置。</span></li><li><b>06 / 返回与停止</b><span>收臂并返回起始区域；运行中持续处理按键停止和动作故障。</span></li></ol>

<div class="carry-example"><span>任务码例子 / 321</span><p>圈位分配为 <b>1 号蓝、2 号绿、3 号红</b>。红→绿→蓝的取放顺序，与“物料应该去哪一个圈”分开保存，流程就不必为每一种任务码重写。</p></div>

## 调试时，先对照哪一段

<div class="field-table-wrap"><table class="field-table"><thead><tr><th>现场问题</th><th>系统里的处理</th><th>需要观察</th></tr></thead><tbody><tr><td>路过时看到了目标，停稳后结果却变了</td><td>区分巡查触发与停稳后的连续帧确认。</td><td>当前区域、目标颜色、站位和结果新鲜度。</td></tr><tr><td>换了区域，却还收到上一段目标</td><td>切换会话，丢弃在途的旧图像结果。</td><td>任务状态、串口响应和目标有效性。</td></tr><tr><td>车在走，机械臂还没到合适位置</td><td>在旋转、升降和底盘动作之间设置互锁。</td><td>动作到位、编码器反馈和运动阶段。</td></tr><tr><td>逻辑上记为抓到，实物却没进车槽</td><td>逻辑车槽状态与实际夹持结果分别检查。</td><td>夹爪、物料、车槽和现场录像。</td></tr></tbody></table></div>

## 当前版本，哪些已经核对

<div class="carry-status"><section><span>已留档</span><h3>构建与烧录</h3><p>交接记录包含 11 月 24 日实机烧录、独立 Flash 读回与 11 月 29 日重编一致性检查。</p></section><section><span>离线检查</span><h3>流程与视觉</h3><p>包内记录为 STM32 主机仿真 67 项命令通过、视觉侧 25 项离线测试通过，含六种任务码和异常处理。</p></section><section><span>继续实车复核</span><h3>间隙与落点</h3><p>V36 维持展开姿态通过通道的实际间隙、首件红料落点与整场表现仍待复核。仿真时间不作为实车成绩。</p></section></div>

<details class="field-detail"><summary>展开看本页采用的资料范围</summary><div>本页依据 V36 交接文档、验证记录与提供的现场视频整理；本轮进行了资料核对与截图提取，没有重新连接小车、烧录或试跑。视觉离线测试使用了颜色备用算法，不能据此宣称原模型准确率。项目源工程、模型权重和内部交接文件未随展示页公开。</div></details>

<section class="mascot-intro"><img src="assets/mascot/mascot-explaining.png" alt="讲解中的地瓜丸吉祥物" width="120" height="120"><div><h3>一个目标，沿着整条链路查。</h3><p>从相机里的目标，到串口里的消息，再到轮子、夹爪和车盘。把每一步的输入、状态和结果对起来，才能定位真正出问题的环节。</p><a href="skills.html#hardware">继续看视觉与控制实践 →</a></div></section>

[[projects|我做过的项目]] · [[ball-balance|车载平衡滚球]] · [[maixcam-tracking|MaixCAM 视觉追踪]] · [[workflow|工程工作流]] · [[contact|去找地瓜丸→]]


## 把现场姿态摆给别人看

配套的 [3D 调车场景](car-3d-scene.html) 已开源，可手动调整底盘、机械臂与物料，复制或导出状态用于交流。它不连接实车，独立于 V36 固件维护。
