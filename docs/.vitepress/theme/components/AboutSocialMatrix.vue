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
  if (!item.copyValue || typeof window === "undefined") return;
  let copied = false;

  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(item.copyValue);
      copied = true;
    } catch {
      copied = false;
    }
  }

  if (!copied && typeof document !== "undefined") {
    const textarea = document.createElement("textarea");
    textarea.value = item.copyValue;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    } finally {
      document.body.removeChild(textarea);
    }
  }

  if (!copied) return;
  copiedId.value = item.id;
  window.clearTimeout(copyTimer);
  copyTimer = window.setTimeout(() => {
    copiedId.value = null;
  }, 2000);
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
            loading="eager"
            decoding="async"
            data-no-zoom="true"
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
      <h3 id="视频传播平台" class="profile-subheading">长视频与合集阵地</h3>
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
                <!-- Bilibili -->
                <svg v-else-if="item.id === 'bilibili'" viewBox="0 0 24 24" fill="none">
                  <path
                    d="m8.2 3.8 2.6 2.7M15.8 3.8l-2.6 2.7"
                    stroke="currentColor"
                    stroke-width="1.7"
                    stroke-linecap="round"
                  />
                  <rect
                    x="3.2"
                    y="6.8"
                    width="17.6"
                    height="13"
                    rx="3.2"
                    stroke="currentColor"
                    stroke-width="1.7"
                  />
                  <path
                    d="M8.8 11.4v3M15.2 11.4v3"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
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

:global(.dark .social-editorial) {
  --mn-ed-green: #4ade80;
  --mn-ed-gold: #eab308;
}

/* Proportional columns matching the natural aspect ratios (1125/1680, 796/960, 987/1347)
   so all three QR images share the exact same rendered height & caption baseline without cropping. */
.qr-gallery {
  display: grid;
  grid-template-columns: minmax(0, 0.6696fr) minmax(0, 0.8292fr) minmax(0, 0.7327fr);
  column-gap: 1.25rem;
  row-gap: 2rem;
  align-items: start;
}

.qr-figure {
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-width: 0;
}

.social-editorial .qr-media {
  width: 100%;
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
  -webkit-touch-callout: default;
}

.qr-caption {
  margin-top: 0.8rem;
  width: 100%;
}

.qr-identity {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.3rem;
  font-size: 0.94rem;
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
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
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
  margin-top: 2.25rem;
  padding-top: 1.35rem;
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

@media (max-width: 640px) {
  .qr-gallery {
    grid-template-columns: 1fr;
    row-gap: 2rem;
  }

  .qr-figure {
    align-items: flex-start;
  }

  .social-editorial .qr-media,
  .qr-caption {
    max-width: 300px;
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
