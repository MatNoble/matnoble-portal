---
title: 关于 MatNoble｜数学科普、数学教育与独立开发
titleTemplate: false
breadcrumb: 关于 MatNoble
description: MatNoble 是数学教育者、数学科普创作者与独立开发者，通过原创数学动画、几何直觉、解题思想与交互式技术，让数学被看见。
keywords: MatNoble, 数学教育, 数学科普, 独立开发, 数学动画, 微积分直觉, How to Solve It, 数学视觉笔记, 让数学被看见
image: /social-card.png
structuredData:
  profile: true
---

<script setup>
import AboutSocialMatrix from './.vitepress/theme/components/AboutSocialMatrix.vue'
</script>

# 关于 MatNoble

<section class="editorial-lead" aria-label="MatNoble 简介">
  <p class="lead-kicker">Make Mathematics Visible</p>
  <p class="lead-headline">让数学被看见。</p>
  <p class="lead-subline">给直觉以理性，给符号以灵魂。</p>

  <div class="lead-prose">
    <p>
      我是 <strong>MatNoble</strong>，一名<strong>数学教育者</strong>、<strong>数学科普创作者</strong>与<strong>独立开发者</strong>。
    </p>
    <p>
      从课堂教学到原创数学动画，从几何直觉到交互式数学实验，我始终在探索同一个问题：如何让抽象的数学变得可见、可理解、可探索？
    </p>
  </div>

  <div class="lead-roles">
    <div class="lead-role">
      <p class="lead-role-title">数学教育者</p>
      <p>高校数学讲师，长期讲授《高等数学》《线性代数》《离散数学》等课程，注重把概念建立、计算流程与几何图像对应起来。</p>
    </div>
    <div class="lead-role">
      <p class="lead-role-title">数学科普创作者</p>
      <p>围绕《微积分直觉》系列动画、<em>How to Solve It</em> 解题思考与结构化视觉笔记，还原公式背后的发现脉络。</p>
    </div>
    <div class="lead-role">
      <p class="lead-role-title">独立开发者</p>
      <p>数学系硕士背景，研究方向涵盖偏微分方程（PDE）数值求解；用代码构建 3D 几何演示、教学实验室与工程工具。</p>
    </div>
  </div>
</section>

## 数学科普与内容创作

在课程教学之外，我持续创作面向理解与思考的数学内容，希望减少符号推导与几何直觉之间的断裂感：

### 数学的发现过程

通过原创数学动画与几何直觉，探索数学概念为何产生、如何建立。不从定义出发直接给出结论，而是回到问题现场，借助 Manim 动态几何让极限、导数与积分的演化过程真正可见。

<div class="works-pair">
  <figure class="work-figure">
    <div class="work-frame">
      <img
        :src="'/p/ep01-squeeze.webp'"
        alt="《微积分直觉》第 01 集：求积与累积——切条夹逼与黎曼和动画关键帧"
        width="1920"
        height="1080"
        loading="eager"
        decoding="async"
      />
    </div>
    <figcaption class="work-caption">
      <p class="work-title">《微积分直觉》第 01 集 · 求积与累积</p>
      <p class="work-summary">从曲边梯形切条夹逼出发，可视化解释为何“最大段宽趋于零”才是控制黎曼和收敛的真正开关。</p>
      <p class="work-links">
        <a href="https://www.youtube.com/watch?v=-vj933aBO8M" target="_blank" rel="noopener noreferrer">观看动画 ↗</a>
        <span aria-hidden="true">·</span>
        <a href="https://blog.matnoble.top/math/calculus/riemann-sum-definite-integral/" target="_blank" rel="noopener noreferrer">文字定本 ↗</a>
        <span aria-hidden="true">·</span>
        <a href="https://teach.matnoble.top/teaching/integral-definition" target="_blank" rel="noopener noreferrer">教学演示 ↗</a>
      </p>
    </figcaption>
  </figure>

  <figure class="work-figure">
    <div class="work-frame">
      <img
        :src="'/p/u2_act2_header.webp'"
        alt="《微积分直觉》第 02 集：导数——一个点附近的世界——同底三角形平移叠合动画关键帧"
        width="1920"
        height="1080"
        loading="lazy"
        decoding="async"
      />
    </div>
    <figcaption class="work-caption">
      <p class="work-title">《微积分直觉》第 02 集 · 导数：一个点附近的世界</p>
      <p class="work-summary">从瞬时速度的测量困境切入，通过同底割线三角形平移叠合，直观展示左右差商向切线斜率的收敛过程。</p>
      <p class="work-links">
        <a href="https://www.youtube.com/watch?v=2GUzdfdMUxM" target="_blank" rel="noopener noreferrer">观看动画 ↗</a>
        <span aria-hidden="true">·</span>
        <a href="https://blog.matnoble.top/math/calculus/derivative-local-change/" target="_blank" rel="noopener noreferrer">文字定本 ↗</a>
      </p>
    </figcaption>
  </figure>
</div>

<div class="creation-columns">
  <div class="creation-col">
    <h3>How to Solve It</h3>
    <p>
      从经典问题出发，寻找解法背后可以迁移的数学思想，而不只是得到答案。着重拆解条件转化、结构识别与检验思路，强调“为什么会这样想”。
    </p>
    <p class="creation-links">
      相关方法笔记：<a href="https://teach.matnoble.top/teaching/derivative-method" target="_blank" rel="noopener noreferrer">微分万能公式 ↗</a> · <a href="https://teach.matnoble.top/tools/di-method" target="_blank" rel="noopener noreferrer">DI 表格积分法 ↗</a>
    </p>
  </div>

  <div class="creation-col">
    <h3>数学视觉笔记</h3>
    <p>
      将零散的知识组织成具有内在联系、值得反复阅读与收藏的视觉笔记。通过推导树、结构化速查表与几何示意图，把单点公式记忆转化为整体脉络。
    </p>
    <p class="creation-links">
      在线资料：<a href="https://teach.matnoble.top/teaching/cheatsheet" target="_blank" rel="noopener noreferrer">微积分公式速查表 ↗</a> · <a href="https://blog.matnoble.top/math/calculus/knowledge-graph/" target="_blank" rel="noopener noreferrer">高等数学知识图谱 ↗</a>
    </p>
  </div>
</div>

> 核心原则：不仅展示计算过程，更强调**可迁移的数学思想**——当题型与符号变化时，真正留下来的是观察结构与拆解问题的方法。

## 社交媒体

不同平台承载着不同形态的数学表达：短视频聚焦几何直觉与解题思路，图文笔记沉淀知识结构，长视频与文章用于系统展开。以下二维码默认直接展示，桌面端可扫码关注，移动端可长按保存图片；公开主页平台附直达链接。

<AboutSocialMatrix />

<span id="技术与教学栈" class="legacy-anchor" aria-hidden="true"></span>

## 教学与技术

<dl class="editorial-dl">
  <div class="editorial-dl-row">
    <dt>教学课程</dt>
    <dd>长期讲授《高等数学》《线性代数》《离散数学》等本科数学基础课程，构建概念建立、计算步骤与几何图像的对应关系。</dd>
  </div>
  <div class="editorial-dl-row">
    <dt>动画与数值实验</dt>
    <dd>使用 <strong>Python / Manim / Matlab</strong> 制作原创数学动画与数值计算实验，将抽象定理转化为连续演化的视觉过程。</dd>
  </div>
  <div class="editorial-dl-row">
    <dt>交互工具与排版</dt>
    <dd>使用 <strong>Vue / TypeScript / Three.js</strong> 开发交互式数学实验与 Web 工具，使用 <strong>LaTeX / Beamer</strong> 排版课程讲义与视觉资料。</dd>
  </div>
  <div class="editorial-dl-row">
    <dt>研究背景</dt>
    <dd>数学系硕士，研究方向包含偏微分方程（PDE）数值求解与计算方法。</dd>
  </div>
</dl>

<span id="站点矩阵与工程" class="legacy-anchor" aria-hidden="true"></span>

## 站点矩阵与开源项目

<dl class="editorial-dl">
  <div class="editorial-dl-row">
    <dt>教学中心</dt>
    <dd><a href="https://teach.matnoble.top/" target="_blank" rel="noopener noreferrer">teach.matnoble.top ↗</a> —— 大学数学（高等数学、线性代数、离散数学）课程大纲、章节化 PDF 课件下载、3D 空间几何实验室与交互式教学工具。</dd>
  </div>
  <div class="editorial-dl-row">
    <dt>技术博客</dt>
    <dd><a href="https://blog.matnoble.top/" target="_blank" rel="noopener noreferrer">blog.matnoble.top ↗</a> —— 《微积分直觉》文字定本、线性代数专题与偏微分方程数值解法手记。</dd>
  </div>
  <div class="editorial-dl-row">
    <dt>语音工坊</dt>
    <dd><a href="https://speak.matnoble.top/" target="_blank" rel="noopener noreferrer">speak.matnoble.top ↗</a> —— 基于深度学习的神经语音合成（TTS）创作平台。</dd>
  </div>
  <div class="editorial-dl-row">
    <dt>光影定格</dt>
    <dd><a href="https://album.matnoble.top/" target="_blank" rel="noopener noreferrer">album.matnoble.top ↗</a> —— 个人摄影与视觉纪实画廊。</dd>
  </div>
  <div class="editorial-dl-row">
    <dt>极客智算</dt>
    <dd><a href="https://t.me/geekai_daily" target="_blank" rel="noopener noreferrer">t.me/geekai_daily ↗</a> —— 基于双云大模型的 Telegram 每日高信噪比科技资讯脱水频道与播发机器人（<a href="https://github.com/MatNoble/geekai-bot" target="_blank" rel="noopener noreferrer">源码仓库 ↗</a>）。</dd>
  </div>
  <div class="editorial-dl-row">
    <dt>开源项目</dt>
    <dd><a href="/projects/">matnoble.top/projects</a> —— 实用工程工具与开源实践，包括 <a href="/manifold/">流形空间 MANIFOLD</a>、<a href="/projects/tts">MatNoble-TTS</a>、<a href="/projects/hust-cnlogo">HUST-cnlogo</a> 与 <a href="/roll-call-beacon/">点名光标 Roll Call Beacon</a>。</dd>
  </div>
  <div class="editorial-dl-row">
    <dt>代码仓库</dt>
    <dd><a href="https://github.com/matnoble" target="_blank" rel="noopener noreferrer">github.com/matnoble ↗</a> —— 开源脚本、LaTeX 模板与教学实验项目仓库。</dd>
  </div>
</dl>

## 联系方式

<dl class="editorial-dl">
  <div class="editorial-dl-row">
    <dt>电子邮箱</dt>
    <dd><a href="mailto:me@matnoble.top">me@matnoble.top</a></dd>
  </div>
  <div class="editorial-dl-row">
    <dt>Telegram</dt>
    <dd>个人联系 <a href="https://t.me/HUSTMatNoble" target="_blank" rel="noopener noreferrer">@HUSTMatNoble ↗</a> · 资讯频道 <a href="https://t.me/geekai_daily" target="_blank" rel="noopener noreferrer">@geekai_daily ↗</a></dd>
  </div>
  <div class="editorial-dl-row">
    <dt>GitHub</dt>
    <dd><a href="https://github.com/matnoble" target="_blank" rel="noopener noreferrer">github.com/matnoble ↗</a></dd>
  </div>
</dl>

<span id="常见问题-faq" class="legacy-anchor" aria-hidden="true"></span>

## 常见问题

<dl class="faq-list">
  <div class="faq-item">
    <dt>MatNoble 是谁？</dt>
    <dd>MatNoble 是一名数学教育者、数学科普创作者与独立开发者，现为高校数学讲师，长期讲授《高等数学》《线性代数》《离散数学》等课程，围绕“让数学被看见（Make Mathematics Visible）”开展数学动画、教学讲义与交互式工具创作。</dd>
  </div>
  <div class="faq-item">
    <dt>MatNoble 创作哪些数学内容？</dt>
    <dd>主要包含三条主线：一是《微积分直觉》等探索概念诞生与几何演化的原创 Manim 动画；二是围绕 <em>How to Solve It</em> 拆解可迁移解题思想；三是将公式与脉络结构化的数学视觉笔记，并配套微分万能公式、DI 表格积分法等教学专题。</dd>
  </div>
  <div class="faq-item">
    <dt>在哪里可以观看数学动画和科普作品？</dt>
    <dd>短视频与图文笔记可在抖音精选（MatNoble·数学直觉，抖音号 <code>342052984</code>）、微信视频号（MatNoble）及小红书（MatNoble，小红书号 <code>742547438</code>）观看；完整动画系列与配套文字定本可前往 <a href="https://www.youtube.com/@MatNobleMath" target="_blank" rel="noopener noreferrer">YouTube (@MatNobleMath) ↗</a> 与 <a href="https://blog.matnoble.top/" target="_blank" rel="noopener noreferrer">MatNoble 技术博客 ↗</a>。</dd>
  </div>
  <div class="faq-item">
    <dt>如何获取课程讲义与交互式学习资源？</dt>
    <dd>本科数学课程大纲、章节化 PDF 课件、3D 空间解析几何实验室与在线计算工具已整理部署至 <a href="https://teach.matnoble.top/" target="_blank" rel="noopener noreferrer"><strong>MatNoble 教学中心 (teach.matnoble.top) ↗</strong></a>；开源工程工具与拓扑曲面实验可在 <a href="/projects/">开源项目页</a> 查看。</dd>
  </div>
</dl>

<style scoped>
/* Editorial Accent Tokens (High-contrast Forest Green & Warm Gold) */
:global(._about) {
  --mn-ed-green: #14532d;
  --mn-ed-gold: #92400e;
}

:global(.dark ._about) {
  --mn-ed-green: #4ade80;
  --mn-ed-gold: #eab308;
}

/* Override low-contrast sky-blue links on About page for WCAG AAA compliance & editorial tone */
:global(.vp-doc._about a) {
  color: #14532d;
  text-decoration: underline;
  text-decoration-color: rgba(20, 83, 45, 0.32);
  text-underline-offset: 3px;
}

:global(.vp-doc._about a:hover) {
  text-decoration-color: #14532d;
}

:global(.dark .vp-doc._about a) {
  color: #4ade80;
  text-decoration-color: rgba(74, 222, 128, 0.35);
}

:global(.dark .vp-doc._about a:hover) {
  text-decoration-color: #4ade80;
}

/* Editorial Heading Rhythm (tighter than global 6rem/4rem) */
:global(.vp-doc._about h2) {
  margin-top: 3.5rem !important;
  margin-bottom: 1rem !important;
}

:global(.vp-doc._about h3) {
  margin-top: 2.25rem !important;
  margin-bottom: 0.75rem !important;
}

/* 1. Editorial Lead / Masthead */
.editorial-lead {
  margin: 0.75rem 0 2.75rem;
  padding-top: 1.25rem;
  border-top: 2px solid var(--mn-ed-green, #14532d);
}

.lead-kicker {
  margin: 0 0 0.45rem !important;
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--mn-ed-gold, #92400e);
}

.lead-headline {
  margin: 0 !important;
  font-family: var(--vp-font-family-heading);
  font-size: clamp(1.75rem, 3.2vw, 2.25rem);
  font-weight: 700;
  line-height: 1.22 !important;
  letter-spacing: -0.015em;
  color: var(--vp-c-text-1);
}

.lead-subline {
  margin: 0.35rem 0 1.4rem !important;
  font-family: var(--vp-font-family-heading);
  font-size: 1.08rem;
  line-height: 1.5 !important;
  color: var(--mn-ed-green, #14532d);
}

.lead-prose {
  padding-left: 1rem;
  border-left: 2px solid var(--mn-ed-gold, #92400e);
  margin-bottom: 2rem;
}

.lead-prose p {
  margin: 0 0 0.75rem !important;
  line-height: 1.85 !important;
  color: var(--vp-c-text-1);
}

.lead-prose p:last-child {
  margin-bottom: 0 !important;
}

.lead-roles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.75rem;
  padding-top: 1.35rem;
  border-top: 1px solid var(--vp-c-divider);
}

.lead-role-title {
  margin: 0 0 0.4rem !important;
  font-family: var(--vp-font-family-heading);
  font-size: 1.02rem;
  font-weight: 650;
  line-height: 1.35 !important;
  color: var(--vp-c-text-1);
}

.lead-role p {
  margin: 0 !important;
  font-size: 0.9rem;
  line-height: 1.7 !important;
  color: var(--vp-c-text-2);
}

/* 2. Math Popularization & Works (Open Editorial Layout) */
.works-pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.75rem;
  margin: 1.25rem 0 2.25rem;
  align-items: start;
}

.work-figure {
  margin: 0;
  padding: 0;
}

.work-frame {
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  overflow: hidden;
  background: #133124;
}

:global(.vp-doc._about) .work-frame img {
  display: block;
  width: 100%;
  max-width: 100%;
  height: auto;
  margin: 0;
  border-radius: 0;
  box-shadow: none;
}

.work-caption {
  margin-top: 0.75rem;
}

.work-title {
  margin: 0 0 0.3rem !important;
  font-weight: 650;
  font-size: 0.96rem;
  line-height: 1.45 !important;
  color: var(--vp-c-text-1);
}

.work-summary {
  margin: 0 0 0.45rem !important;
  font-size: 0.87rem;
  line-height: 1.65 !important;
  color: var(--vp-c-text-2);
}

.work-links {
  margin: 0 !important;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.84rem;
  line-height: 1.5 !important;
}

.legacy-anchor {
  display: block;
  position: relative;
  top: -80px;
  visibility: hidden;
}

.creation-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem;
  margin: 1.5rem 0 1.75rem;
  padding-top: 1.35rem;
  border-top: 1px solid var(--vp-c-divider);
}

.creation-col h3 {
  margin: 0 0 0.5rem !important;
  font-size: 1.18rem !important;
}

.creation-col p {
  margin: 0 0 0.55rem !important;
  font-size: 0.92rem;
  line-height: 1.75 !important;
  color: var(--vp-c-text-2);
}

.creation-links {
  margin: 0 !important;
  font-size: 0.85rem !important;
  color: var(--vp-c-text-2);
}

/* 4, 5, 6. Editorial Definition Rows */
.editorial-dl {
  margin: 1rem 0 2rem;
  border-top: 1px solid var(--vp-c-divider);
}

.editorial-dl-row {
  display: grid;
  grid-template-columns: 10.5rem minmax(0, 1fr);
  gap: 1.25rem;
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--vp-c-divider);
  align-items: baseline;
}

.editorial-dl-row dt {
  font-weight: 600;
  font-size: 0.92rem;
  color: var(--vp-c-text-1);
}

.editorial-dl-row dd {
  margin: 0;
  font-size: 0.93rem;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

/* 7. FAQ */
.faq-list {
  margin: 1rem 0 2rem;
  border-top: 1px solid var(--vp-c-divider);
}

.faq-item {
  padding: 1.1rem 0;
  border-bottom: 1px solid var(--vp-c-divider);
}

.faq-item dt {
  margin-bottom: 0.4rem;
  font-family: var(--vp-font-family-heading);
  font-size: 1.08rem;
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.faq-item dd {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}

.faq-item code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.84em;
  background: transparent !important;
  color: var(--vp-c-text-1) !important;
  padding: 0 !important;
}

@media (max-width: 820px) {
  .lead-roles {
    grid-template-columns: 1fr;
    gap: 1.15rem;
  }
}

@media (max-width: 640px) {
  .works-pair,
  .creation-columns {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .editorial-dl-row {
    grid-template-columns: 1fr;
    gap: 0.25rem;
  }
}
</style>
