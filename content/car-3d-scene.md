---
title: 搬运车 3D 调车场景｜把现场状态摆清楚
description: 开源的 Three.js 调车工作台，支持姿态与物料编辑、流程预设、部件查看及状态导入导出。
date: 2026-11-30
modified: 2026-11-30
tags:
  - 更多作品
  - 视觉与运动控制
  - 开源工具
publish: true
---

<section class="mascot-intro"><img src="assets/mascot/mascot-explaining.png" alt="讲解中的地瓜丸" width="120" height="120"><div><span class="field-kicker">地瓜丸 · 开源调车工作台</span><h2>别只说“夹爪碰到了”，<br>把当时的姿态摆出来。</h2><p>把车身位置、航向、旋转轴、升降量与三件物料放到同一个场景里。可以自己拖动观察，也可以把当前状态导出，让一起调试的人看到相同的布局。</p><a href="https://dgwfpga.cn/portfolio-media/20261109/assets/car-3d-viewer/index.html" target="_blank" rel="noopener">打开在线 3D 场景 ↗</a> · <a href="https://github.com/bvsdehdshfbs300-debug/dgw-car-3d-scene">查看 MIT 开源仓库 →</a></div></section>

<figure class="case-figure"><a class="case-image-link gallery-full" href="assets/car-3d-20261130/scene-overview.webp"><img src="assets/car-3d-20261130/scene-overview.webp" alt="工具真实运行界面：全场布局和姿态面板" width="1440" height="1000" loading="eager"></a><figcaption>实际运行截图。全场视图把启停区、原料区、粗加工区和暂存区放在一起，右侧编辑姿态。</figcaption></figure>

## 从一个调车问题开始

<ol class="field-path"><li><b>选环节</b>从十个流程预设里找到当前阶段，再切换任务码与原料排列。</li><li><b>摆姿态</b>修改 X/Y、航向、旋转角、下降量和舵机角度，指定物料在夹爪、车槽或地面。</li><li><b>看部件</b>切换俯视、看车和夹爪近看，点击模型或编号核对功能与接口。</li><li><b>分享状态</b>写下现场现象，复制状态说明，或导出 JSON 供下次导入恢复。</li></ol>

<figure class="case-figure"><a class="case-image-link gallery-full" href="assets/car-3d-20261130/scene-robot.webp"><img src="assets/car-3d-20261130/scene-robot.webp" alt="车辆近景：机械臂、三槽盘和物料位置" width="1440" height="1000" loading="lazy"></a><figcaption>“看车”视图展示机构与车盘的相对位置，配合参数调整定位要讨论的姿态。</figcaption></figure>

## 工具里，几类数据分别保存

| 部分 | 实现 |
| --- | --- |
| 三维场景 | Three.js 0.187.0，程序化搭建场地、底盘、机构与物料；部件拾取和多视角观察 |
| 状态与流程 | JavaScript 状态模型、参数范围和占位校验、十个流程示意预设 |
| 保存与分享 | 浏览器本地保存、JSON 导入导出、可复制的文字报告 |
| 构建与离线 | esbuild 打包，生成可直接打开的独立 HTML；运行不依赖远端 CDN |

## 适合怎么用

<div class="carry-pair"><section><h3>把交流落到同一幅画面</h3><p>说明哪件物料在哪个槽、机械臂转到什么角度、车头朝哪里。对话里的“左边”“再往后一点”就有了可核对的坐标和部件。</p></section><section><h3>实车结论仍回到现场</h3><p>这是手动描述与观察工具，不连接实车。流程预设不代表轨迹执行或抓取验证，车体与机构部分为估算，底盘提示不包含机械臂、线缆与真实碰撞。</p></section></div>

## 开源与复现

[打开源码仓库 →](https://github.com/bvsdehdshfbs300-debug/dgw-car-3d-scene) · [下载离线单文件 →](https://dgwfpga.cn/portfolio-media/20261109/assets/car-3d-viewer/standalone.html)

仓库提供场景源码、状态模型、页面、构建脚本、使用说明和六项自动测试。已核对本地构建、视角切换、姿态修改和状态导出。项目代码以 MIT 发布，保留 Three.js 许可证；比赛规则原图没有纳入再分发，改用工具自身的场地俯视图。

[[smart-car|看智能搬运车实拍与系统设计]] · [[projects|我做过的项目]] · [[workflow|工程工作流]] · [[contact|去找地瓜丸→]]
