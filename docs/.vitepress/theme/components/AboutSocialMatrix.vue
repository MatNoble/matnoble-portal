<script setup lang="ts">
import { computed, onUnmounted, ref } from "vue";
import {
  ABOUT_SOCIAL_PLATFORMS,
  type SocialPlatformItem,
} from "../data/socials";

const qrPlatforms = computed(() =>
  ABOUT_SOCIAL_PLATFORMS.filter((item) => Boolean(item.qrImage))
);

const linkPlatforms = computed(() =>
  ABOUT_SOCIAL_PLATFORMS.filter((item) => !item.qrImage && Boolean(item.url))
);

const copiedId = ref<string | null>(null);
let copyTimer: number | undefined;

async function copyHandle(item: SocialPlatformItem) {
  if (!item.copyValue || typeof navigator === "undefined") return;
  try {
    await navigator.clipboard.writeText(item.copyValue);
    copiedId.value = item.id;
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      copiedId.value = null;
    }, 2000);
  } catch {
    // Clipboard API may be unavailable in restricted contexts
  }
}

onUnmounted(() => {
  if (typeof window !== "undefined") {
    window.clearTimeout(copyTimer);
  }
});
</script>

<template>
  <div class="social-editorial">
    <div class="qr-gallery">
      <figure
        v-for="item in qrPlatforms"
        :key="item.id"
        class="qr-figure"
        :data-platform="item.id"
      >
        <div class="qr-media" :class="`qr-media--${item.id}`">
          <img
            :src="item.qrImage"
            :alt="item.qrAlt || `${item.name}（${item.account}）二维码`"
            :width="item.qrWidth"
            :height="item.qrHeight"
            loading="lazy"
            decoding="async"
            class="qr-img"
          />
        </div>

        <figcaption class="qr-caption">
          <div class="qr-identity">
            <span class="qr-platform">{{ item.name }}</span>
            <span class="qr-sep" aria-hidden="true">·</span>
            <span class="qr-account">{{ item.account }}</span>
          </div>

          <p
            v-if="
              item.handleLabel &&
              item.handleValue &&
              item.handleValue !== item.account
            "
            class="qr-handle"
          >
            <span>{{ item.handleLabel }}：<code>{{ item.handleValue }}</code></span>
            <button
              v-if="item.copyValue"
              type="button"
              class="qr-copy-btn"
              @click="copyHandle(item)"
            >
              {{ copiedId === item.id ? "已复制" : "复制" }}
            </button>
          </p>

          <p class="qr-desc">{{ item.positioning }}</p>

          <div class="qr-actions">
            <a
              :href="item.qrImage"
              target="_blank"
              rel="noopener noreferrer"
              class="qr-aux-link"
            >
              查看原图 ↗
            </a>
            <a
              v-if="item.url"
              :href="item.url"
              target="_blank"
              rel="noopener noreferrer"
              class="qr-aux-link"
            >
              网页主页 ↗
            </a>
          </div>
        </figcaption>
      </figure>
    </div>

    <div class="profile-links-block">
      <h3 id="公开主页" class="profile-subheading">公开主页与长内容阵地</h3>
      <ul class="profile-list">
        <li v-for="item in linkPlatforms" :key="item.id" class="profile-item">
          <a
            :href="item.url"
            target="_blank"
            rel="noopener noreferrer"
            class="profile-link"
          >
            <span class="profile-main">
              <span class="profile-icon" aria-hidden="true">
                <!-- YouTube -->
                <svg v-if="item.id === 'youtube'" viewBox="0 0 24 24" fill="none">
                  <rect
                    x="2.8"
                    y="5.5"
                    width="18.4"
                    height="13"
                    rx="3.8"
                    stroke="currentColor"
                    stroke-width="1.7"
                  />
                  <path d="M10.2 9.2 15.6 12l-5.4 2.8V9.2Z" fill="currentColor" />
                </svg>
                <!-- Zhihu -->
                <svg v-else-if="item.id === 'zhihu'" viewBox="0 0 24 24" fill="none">
                  <rect
                    x="3.5"
                    y="4"
                    width="17"
                    height="16"
                    rx="3.5"
                    stroke="currentColor"
                    stroke-width="1.7"
                  />
                  <path
                    d="M7.5 9h4.5M9.7 9v6.2M7.5 12.2h4.2M14 9.2h3v5.6h-3z"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <!-- GitHub -->
                <svg v-else-if="item.id === 'github'" viewBox="0 0 24 24" fill="none">
                  <path
                    fill="currentColor"
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M12 2.5a9.5 9.5 0 0 0-3 18.51c.48.09.65-.2.65-.46v-1.6c-2.66.58-3.22-1.13-3.22-1.13-.44-1.1-1.06-1.4-1.06-1.4-.87-.59.07-.58.07-.58.96.07 1.47.98 1.47.98.85 1.46 2.24 1.04 2.79.8.09-.62.33-1.04.6-1.28-2.12-.24-4.35-1.06-4.35-4.72 0-1.04.37-1.9.98-2.57-.1-.24-.42-1.22.1-2.54 0 0 .8-.26 2.61.98a9.07 9.07 0 0 1 4.76 0c1.82-1.24 2.61-.98 2.61-.98.52 1.32.2 2.3.1 2.54.61.67.98 1.53.98 2.57 0 3.67-2.23 4.48-4.36 4.71.34.3.65.88.65 1.77v2.63c0 .26.17.56.66.46A9.5 9.5 0 0 0 12 2.5Z"
                  />
                </svg>
              </span>
              <span class="profile-name">{{ item.name }}</span>
              <span class="profile-handle">{{ item.account }}</span>
            </span>
            <span class="profile-meta">
              <span class="profile-desc">{{ item.positioning }}</span>
              <span class="profile-arrow" aria-hidden="true">↗</span>
            </span>
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.social-editorial {
  --mn-ed-green: #14532d;
  --mn-ed-gold: #92400e;
  margin: 1.5rem 0 2.5rem;
}

:global(.dark) .social-editorial {
  --mn-ed-green: #4ade80;
  --mn-ed-gold: #eab308;
}

.qr-gallery {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: 1.5rem;
  row-gap: 2rem;
  align-items: start;
}

.qr-figure {
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
}

.social-editorial .qr-media {
  width: 100%;
  max-width: 280px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  overflow: hidden;
  background: transparent;
}

.social-editorial .qr-media--wechat-channels,
.social-editorial .qr-media--xiaohongshu {
  background: #ffffff;
}

.social-editorial .qr-media img.qr-img {
  display: block;
  width: 100%;
  max-width: 100%;
  height: auto;
  margin: 0;
  border-radius: 0;
  box-shadow: none;
  object-fit: contain;
  filter: none !important;
}

.qr-caption {
  margin-top: 0.8rem;
  width: 100%;
  max-width: 300px;
}

.qr-identity {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.35rem;
  font-size: 0.96rem;
  line-height: 1.4;
}

.qr-platform {
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.qr-sep {
  color: var(--vp-c-text-3);
}

.qr-account {
  color: var(--mn-ed-green);
  font-weight: 500;
}

.qr-handle {
  margin: 0.3rem 0 0 !important;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.84rem;
  line-height: 1.5 !important;
  color: var(--vp-c-text-2);
}

.qr-handle code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82rem;
  background: transparent !important;
  color: var(--vp-c-text-1) !important;
  padding: 0 !important;
}

.qr-copy-btn {
  border: 0;
  border-bottom: 1px solid var(--vp-c-divider);
  background: transparent;
  padding: 0 0.1rem;
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--mn-ed-gold);
  cursor: pointer;
  line-height: 1.3;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.qr-copy-btn:hover {
  border-bottom-color: currentColor;
}

.qr-desc {
  margin: 0.28rem 0 0 !important;
  font-size: 0.85rem;
  line-height: 1.55 !important;
  color: var(--vp-c-text-2);
}

.qr-actions {
  margin-top: 0.35rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
}

.qr-aux-link {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--mn-ed-green) !important;
  text-decoration: none !important;
  border-bottom: 1px solid transparent;
  transition: border-color 0.15s ease;
}

.qr-aux-link:hover {
  border-bottom-color: currentColor;
}

.profile-links-block {
  margin-top: 2.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--vp-c-divider);
}

.profile-subheading {
  margin: 0 0 0.85rem !important;
  font-size: 1.08rem !important;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.profile-list {
  list-style: none !important;
  margin: 0 !important;
  padding: 0 !important;
  border-top: 1px solid var(--vp-c-divider);
}

.profile-item {
  margin: 0 !important;
  padding: 0 !important;
  max-width: none !important;
  border-bottom: 1px solid var(--vp-c-divider);
}

.profile-link {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.8rem 0.15rem;
  text-decoration: none !important;
  color: inherit !important;
  transition: background-color 0.15s ease;
}

.profile-link:hover .profile-name,
.profile-link:hover .profile-arrow {
  color: var(--mn-ed-green);
}

.profile-main {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  flex-shrink: 0;
}

.profile-icon {
  width: 18px;
  height: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--mn-ed-green);
}

.profile-icon svg {
  width: 18px;
  height: 18px;
}

.profile-name {
  font-weight: 600;
  font-size: 0.96rem;
  color: var(--vp-c-text-1);
  transition: color 0.15s ease;
}

.profile-handle {
  font-family: var(--vp-font-family-mono);
  font-size: 0.84rem;
  color: var(--vp-c-text-2);
}

.profile-meta {
  display: inline-flex;
  align-items: baseline;
  gap: 0.65rem;
  min-width: 0;
  text-align: right;
}

.profile-desc {
  font-size: 0.86rem;
  color: var(--vp-c-text-2);
  line-height: 1.5;
}

.profile-arrow {
  font-size: 0.9rem;
  color: var(--mn-ed-gold);
  flex-shrink: 0;
  transition: transform 0.15s ease, color 0.15s ease;
}

.profile-link:hover .profile-arrow {
  transform: translate(1px, -1px);
}

@media (max-width: 820px) {
  .qr-gallery {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .qr-gallery {
    grid-template-columns: 1fr;
    row-gap: 2rem;
  }

  .social-editorial .qr-media,
  .qr-caption {
    max-width: 320px;
  }

  .profile-link {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.3rem;
  }

  .profile-meta {
    text-align: left;
    padding-left: 1.6rem;
  }
}
</style>
