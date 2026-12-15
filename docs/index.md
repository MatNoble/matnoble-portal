---
layout: page
title: MatNoble｜数学教育者、数学科普创作者与独立开发者
breadcrumb: 首页
titleTemplate: false
description: MatNoble 是数学教育者、数学科普创作者与独立开发者的个人数字门户。让数学被看见（Make Mathematics Visible），连接数学直觉、课堂教学、原创数学动画与技术实践。
---

<script setup>
import { defineAsyncComponent } from 'vue'

const HighFidelityHero = defineAsyncComponent(() => import('./.vitepress/theme/components/HighFidelityHero.vue'))
const SiteMatrix = defineAsyncComponent(() => import('./.vitepress/theme/components/SiteMatrix.vue'))
const FollowSection = defineAsyncComponent(() => import('./.vitepress/theme/components/FollowSection.vue'))
</script>

<HighFidelityHero 
  name="MatNoble"
  text="让数学被看见。"
  tagline="数学教育者 · 数学科普创作者 · 独立开发者 —— 连接数学直觉、课堂教学与技术实践。"
  :actions="[
    { theme: 'brand', text: '访问教学中心 ↗', link: 'https://teach.matnoble.top/' },
    { theme: 'alt', text: '关于 MatNoble', link: '/about' }
  ]"
/>

<div class="enterprise-gateway">

<section class="gateway-section">
  <h2 class="section-title">
    站点矩阵
    <span class="section-subtitle">Site Matrix</span>
  </h2>
  
  <SiteMatrix />
</section>

<!-- Section 3: Contact / CTA -->
<FollowSection />

</div>

<style scoped>
.enterprise-gateway {
  max-width: 1152px;
  margin: 0 auto;
}

.gateway-section {
  padding: 40px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  scroll-margin-top: 80px;
}

.gateway-section > * {
  width: 100%;
}

.section-title {
  text-align: center;
  font-family: var(--vp-font-family-heading);
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 24px;
  color: var(--mn-text);
  border: none;
  line-height: 1.2;
}

.section-subtitle {
  display: block;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--mn-text-muted);
  margin-top: 4px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

@media (max-width: 768px) {
  .gateway-section { padding: 32px 16px; }
  .section-title { font-size: 1.6rem; margin-bottom: 20px; }
  .section-subtitle { font-size: 0.9rem; }
}
</style>
