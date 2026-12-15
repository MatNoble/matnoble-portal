---
title: 关于 MatNoble｜数学科普、数学教育与独立开发
titleTemplate: false
breadcrumb: 关于 MatNoble
description: MatNoble 是数学教育者、数学科普创作者与独立开发者，通过原创数学动画、几何直觉、解题思想与交互式技术，让数学被看见。
keywords: MatNoble, 数学教育, 数学科普, 独立开发, 数学动画, 微积分直觉, How to Solve It, 数学视觉笔记, 让数学被看见
image: /social-card.png
relatedPosts: false
share: false
comment: false
structuredData:
  profile: true
---

<script setup>
import AboutSocialMatrix from './.vitepress/theme/components/AboutSocialMatrix.vue'
import { BRAND_PROFILE } from './.vitepress/theme/data/socials'
</script>

# 关于 MatNoble

<section class="editorial-lead" aria-label="MatNoble 简介">
  <div class="lead-masthead">
    <img
      src="/avatar.png"
      alt="MatNoble 品牌徽标（赵爽弦图几何印记）"
      width="512"
      height="512"
      loading="eager"
      decoding="async"
      data-no-zoom="true"
      class="lead-avatar"
    />
    <div class="lead-titles">
      <p class="lead-kicker">{{ BRAND_PROFILE.sloganEn }}</p>
      <p class="lead-headline">{{ BRAND_PROFILE.sloganZh }}</p>
      <p class="lead-subline">{{ BRAND_PROFILE.philosophy }}</p>
    </div>
  </div>

  <div class="lead-prose">
    <p>
      我是 <strong>{{ BRAND_PROFILE.name }}</strong>，一名<strong>数学教育者</strong>、<strong>数学科普创作者</strong>与<strong>独立开发者</strong>。
    </p>
    <p>
      从课堂教学到原创数学动画，从几何直觉到交互式数学实验，我始终在探索同一个问题：如何让抽象的数学变得可见、可理解、可探索？不仅展示计算过程，更强调可迁移的数学思想。
    </p>
  </div>

  <div class="lead-roles">
    <div class="lead-role">
      <p class="lead-role-title">数学教育者</p>
      <p>长期从事《高等数学》《线性代数》《离散数学》等课程教学，注重概念建立、计算步骤与几何图像之间的对应。</p>
    </div>
    <div class="lead-role">
      <p class="lead-role-title">数学科普创作者</p>
      <p>以动态几何可视化、解题思路拆解与知识图谱笔记为载体，还原公式与定理背后的发现脉络。</p>
    </div>
    <div class="lead-role">
      <p class="lead-role-title">独立开发者</p>
      <p>数学系硕士背景，研究方向涵盖偏微分方程（PDE）数值求解；用代码构建 3D 几何演示与开源工程工具。</p>
    </div>
  </div>
</section>

## 数学科普与内容创作

在课程教学之外，我围绕三条真实主线持续创作，希望弥合符号推导与几何直觉之间的断裂：

<div class="works-editorial">
  <article class="work-row">
    <figure class="work-media">
      <div class="work-frame">
        <img
          :src="'/p/ep01-squeeze.webp'"
          alt="《微积分直觉》第 01 集：求积与累积——切条夹逼与黎曼和动画关键帧"
          width="1920"
          height="1080"
          loading="eager"
          decoding="async"
          class="work-img"
        />
      </div>
    </figure>
    <div class="work-body">
      <h3 id="微积分直觉">微积分直觉</h3>
      <p class="work-title">代表作：《微积分直觉》EP01 · 求积与累积</p>
      <p class="work-summary">
        通过原创数学动画与几何直觉，探索概念为何产生、如何建立，让观众参与发现过程。本集从曲边梯形切条夹逼与反例出发，可视化解释为何“最大段宽趋于零”才是控制黎曼和收敛的真正开关。
      </p>
      <p class="work-links">
        <a href="https://www.youtube.com/watch?v=-vj933aBO8M" target="_blank" rel="noopener noreferrer">YouTube 观看 ↗</a>
        <span aria-hidden="true">·</span>
        <a href="https://www.bilibili.com/video/BV1ENyhzjEJ4/" target="_blank" rel="noopener noreferrer">Bilibili 观看 ↗</a>
        <span aria-hidden="true">·</span>
        <a href="https://blog.matnoble.top/math/calculus/riemann-sum-definite-integral/" target="_blank" rel="noopener noreferrer">文字定本 ↗</a>
        <span aria-hidden="true">·</span>
        <a href="https://teach.matnoble.top/teaching/integral-definition" target="_blank" rel="noopener noreferrer">教学演示 ↗</a>
      </p>
    </div>
  </article>

  <article class="work-row">
    <figure class="work-media">
      <div class="work-frame">
        <img
          src="/assets/images/works/htsi-int-05.webp"
          alt="How to Solve It 积分 05 封面：一个三角形，找到积分里的微分"
          width="1920"
          height="1080"
          loading="eager"
          decoding="async"
          class="work-img"
        />
      </div>
    </figure>
    <div class="work-body">
      <h3 id="how-to-solve-it">How to Solve It</h3>
      <p class="work-title">代表作：积分 05 · 一个三角形，识别隐藏微分</p>
      <p class="work-summary">
        从经典问题出发，不仅展示如何求解，更强调为什么这样想以及方法如何迁移。本期把 √(1 + <em>x</em><sup>2</sup>) 放入直角三角形建立几何与微分关系，一眼认出隐藏微分，串联起同分母根式积分的通用观察法。
      </p>
      <p class="work-links">
        <a href="https://www.youtube.com/shorts/384sJ0DvR1g" target="_blank" rel="noopener noreferrer">YouTube 短片 ↗</a>
        <span aria-hidden="true">·</span>
        <a href="https://teach.matnoble.top/teaching/derivative-method" target="_blank" rel="noopener noreferrer">微分万能公式 ↗</a>
        <span aria-hidden="true">·</span>
        <a href="https://teach.matnoble.top/tools/di-method" target="_blank" rel="noopener noreferrer">DI 表格积分法 ↗</a>
      </p>
    </div>
  </article>

  <article class="work-row">
    <figure class="work-media work-media--portrait">
      <div class="work-frame work-frame--portrait">
        <img
          src="/assets/images/works/visual-notes-10.webp"
          alt="第 10 期精品数学图文封面：做积分，如何找到题眼？"
          width="1440"
          height="1920"
          loading="eager"
          decoding="async"
          class="work-img"
        />
      </div>
    </figure>
    <div class="work-body">
      <h3 id="数学视觉笔记">数学视觉笔记</h3>
      <p class="work-title">代表作：第 10 期精品数学图文 · 做积分，如何找到题眼？</p>
      <p class="work-summary">
        将零散的公式、概念与解法组织为具有内在联系的知识体系，沉淀为可反复阅读与复习的视觉资料。第 10 期积分专题图文汇总前九期 11 道经典积分的题眼识别、奇偶递推规律与四维解题思维地图。
      </p>
      <p class="work-links">
        <a href="https://teach.matnoble.top/teaching/cheatsheet" target="_blank" rel="noopener noreferrer">微积分公式速查表 ↗</a>
        <span aria-hidden="true">·</span>
        <a href="https://blog.matnoble.top/math/calculus/knowledge-graph/" target="_blank" rel="noopener noreferrer">高等数学知识图谱 ↗</a>
        <span aria-hidden="true">·</span>
        <a href="https://www.xiaohongshu.com/user/profile/5590f9bfa75c951aecf6c2fa" target="_blank" rel="noopener noreferrer">小红书主页 ↗</a>
      </p>
    </div>
  </article>
</div>

> 核心原则：不仅展示计算过程，更强调**可迁移的数学思想**——当题型与符号变化时，真正留下来的是观察结构与拆解问题的方法。

## 社交媒体

不同平台承载着不同形态的数学表达：短视频聚焦几何直觉与解题思路，图文笔记沉淀知识脉络，长视频与合集用于系统展开。以下三张分享图片默认直接展示，桌面端可扫码关注，移动端可长按保存；长视频与合集阵地附直达链接。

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
    <dd><a :href="BRAND_PROFILE.geekaiChannelUrl" target="_blank" rel="noopener noreferrer">t.me/geekai_daily ↗</a> —— 基于双云大模型的 Telegram 每日高信噪比科技资讯脱水频道与播发机器人。</dd>
  </div>
  <div class="editorial-dl-row">
    <dt>开源项目</dt>
    <dd><a href="/projects/">matnoble.top/projects</a> —— 实用工程工具与开源实践，包括 <a href="/manifold/">流形空间 MANIFOLD</a>、<a href="/projects/tts">MatNoble-TTS</a>、<a href="/projects/hust-cnlogo">HUST-cnlogo</a> 与 <a href="/roll-call-beacon/">点名光标 Roll Call Beacon</a>。</dd>
  </div>
  <div class="editorial-dl-row">
    <dt>代码仓库</dt>
    <dd><a :href="BRAND_PROFILE.githubUrl" target="_blank" rel="noopener noreferrer">github.com/matnoble ↗</a> —— 开源脚本、LaTeX 模板与教学实验项目仓库。</dd>
  </div>
</dl>

## 联系方式

<dl class="editorial-dl">
  <div class="editorial-dl-row">
    <dt>电子邮箱</dt>
    <dd><a :href="`mailto:${BRAND_PROFILE.email}`">{{ BRAND_PROFILE.email }}</a></dd>
  </div>
  <div class="editorial-dl-row">
    <dt>Telegram</dt>
    <dd><a :href="BRAND_PROFILE.telegramUrl" target="_blank" rel="noopener noreferrer">{{ BRAND_PROFILE.telegramHandle }} ↗</a></dd>
  </div>
</dl>

<span id="常见问题-faq" class="legacy-anchor" aria-hidden="true"></span>

## 常见问题

<dl class="faq-list">
  <div class="faq-item">
    <dt>MatNoble 是谁？</dt>
    <dd>MatNoble 是一名数学教育者、数学科普创作者与独立开发者，拥有数学系硕士背景，长期从事大学数学教学、偏微分方程数值计算与交互式技术开发，围绕“让数学被看见（Make Mathematics Visible）”开展创作。</dd>
  </div>
  <div class="faq-item">
    <dt>MatNoble 的数学科普有什么特色？</dt>
    <dd>核心理念是“给直觉以理性，给符号以灵魂”。内容不满足于罗列结论或应试套路，而是回到问题现场，借助动态几何可视化与结构拆解讲清概念如何诞生、思路如何迁移。</dd>
  </div>
  <div class="faq-item">
    <dt>MatNoble 创作哪些数学内容？</dt>
    <dd>目前围绕三条主线展开：探索概念建立与几何演化的《微积分直觉》原创动画、拆解一题多解与可迁移思想的 <em>How to Solve It</em> 短片系列，以及将公式串联为知识脉络的数学视觉笔记。</dd>
  </div>
  <div class="faq-item">
    <dt>在哪里可以观看原创数学作品？</dt>
    <dd>短视频与图文笔记可在抖音精选（MatNoble·数学直觉，抖音号 <code>342052984</code>）、微信视频号（MatNoble）及小红书（MatNoble，小红书号 <code>742547438</code>）观看；长视频与合集发布于 <a href="https://www.youtube.com/@MatNobleMath" target="_blank" rel="noopener noreferrer">YouTube (@MatNobleMath) ↗</a> 与 <a href="https://space.bilibili.com/102521524" target="_blank" rel="noopener noreferrer">Bilibili (MatNoble数学直觉) ↗</a>，文字定本发布于 <a href="https://blog.matnoble.top/" target="_blank" rel="noopener noreferrer">MatNoble 技术博客 ↗</a>。</dd>
  </div>
  <div class="faq-item">
    <dt>如何获取课程讲义与交互式学习资源？</dt>
    <dd>课程大纲、章节化 PDF 课件、3D 空间解析几何实验室与在线计算工具已整理至 <a href="https://teach.matnoble.top/" target="_blank" rel="noopener noreferrer"><strong>MatNoble 教学中心 (teach.matnoble.top) ↗</strong></a>；开源工具与 3D 拓扑曲面实验可在 <a href="/projects/">开源项目页</a> 查看。</dd>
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
  padding-top: 1.35rem;
  border-top: 2px solid var(--mn-ed-green, #14532d);
}

.lead-masthead {
  display: flex;
  align-items: center;
  gap: 1.15rem;
  margin-bottom: 1.45rem;
}

.lead-masthead img.lead-avatar {
  width: 68px;
  height: 68px;
  flex-shrink: 0;
  margin: 0;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  box-shadow: none;
  display: block;
  object-fit: cover;
}

.lead-titles {
  min-width: 0;
}

.lead-kicker {
  margin: 0 0 0.35rem !important;
  font-family: var(--vp-font-family-mono);
  font-size: 0.76rem;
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
  line-height: 1.2 !important;
  letter-spacing: -0.015em;
  color: var(--vp-c-text-1);
}

.lead-subline {
  margin: 0.3rem 0 0 !important;
  font-family: var(--vp-font-family-heading);
  font-size: 1.05rem;
  line-height: 1.45 !important;
  color: var(--mn-ed-green, #14532d);
}

.lead-prose {
  padding-left: 1rem;
  border-left: 2px solid var(--mn-ed-gold, #92400e);
  margin-bottom: 1.85rem;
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

/* 2. Math Popularization & Works (3 Balanced Open Horizontal Rows) */
.works-editorial {
  margin: 1.25rem 0 1.75rem;
  border-top: 1px solid var(--vp-c-divider);
}

.work-row {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  gap: 1.65rem;
  padding: 1.65rem 0;
  border-bottom: 1px solid var(--vp-c-divider);
  align-items: start;
}

.work-media {
  margin: 0;
  padding: 0;
}

.work-media--portrait {
  display: flex;
  justify-content: flex-start;
}

.work-frame {
  width: 100%;
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  overflow: hidden;
  background: #133124;
}

.work-frame--portrait {
  max-width: 196px;
  background: #f5f2eb;
}

.work-row .work-frame img.work-img {
  display: block;
  width: 100%;
  max-width: 100%;
  height: auto;
  margin: 0;
  border-radius: 0;
  box-shadow: none;
}

.work-body {
  min-width: 0;
}

.work-body h3 {
  margin: 0 0 0.35rem !important;
  font-size: 1.22rem !important;
  line-height: 1.3 !important;
}

.work-title {
  margin: 0 0 0.45rem !important;
  font-weight: 600;
  font-size: 0.94rem;
  line-height: 1.45 !important;
  color: var(--mn-ed-green, #14532d);
}

.work-summary {
  margin: 0 0 0.65rem !important;
  font-size: 0.91rem;
  line-height: 1.75 !important;
  color: var(--vp-c-text-2);
}

.work-links {
  margin: 0 !important;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.85rem;
  line-height: 1.5 !important;
}

.legacy-anchor {
  display: block;
  position: relative;
  top: -80px;
  visibility: hidden;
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
  .lead-masthead {
    align-items: flex-start;
    gap: 0.9rem;
  }

  .lead-masthead img.lead-avatar {
    width: 56px;
    height: 56px;
  }

  .work-row {
    grid-template-columns: 1fr;
    gap: 1rem;
    padding: 1.35rem 0;
  }

  .work-frame--portrait {
    max-width: 240px;
  }

  .editorial-dl-row {
    grid-template-columns: 1fr;
    gap: 0.25rem;
  }
}
</style>
