export type SocialPlatformId =
  | "douyin"
  | "wechat-channels"
  | "xiaohongshu"
  | "youtube"
  | "bilibili";

export interface SocialPlatformItem {
  id: SocialPlatformId;
  name: string;
  account: string;
  handleLabel?: string;
  handleValue?: string;
  copyValue?: string;
  positioning: string;
  url?: string;
  qrImage?: string;
  qrWidth?: number;
  qrHeight?: number;
  qrAlt?: string;
}

export const BRAND_PROFILE = {
  name: "MatNoble",
  alternateName: ["MatNoble·数学直觉", "MatNoble数学直觉"],
  titleIdentity: "数学教育者 · 数学科普创作者 · 独立开发者",
  sloganZh: "让数学被看见。",
  sloganEn: "Make Mathematics Visible.",
  philosophy: "给直觉以理性，给符号以灵魂。",
  email: "me@matnoble.top",
  githubUrl: "https://github.com/matnoble",
  githubHandle: "matnoble",
  telegramUrl: "https://t.me/HUSTMatNoble",
  telegramHandle: "@HUSTMatNoble",
  geekaiChannelUrl: "https://t.me/geekai_daily",
  geekaiChannelHandle: "@geekai_daily",
  zhihuUrl: "https://www.zhihu.com/people/matnoble",
} as const;

export const ABOUT_SOCIAL_PLATFORMS: SocialPlatformItem[] = [
  {
    id: "douyin",
    name: "抖音精选",
    account: "MatNoble·数学直觉",
    handleLabel: "抖音号",
    handleValue: "342052984",
    copyValue: "342052984",
    positioning: "数学动画、几何直觉与解题思路",
    qrImage: "/p/bytedance.webp",
    qrWidth: 1125,
    qrHeight: 1680,
    qrAlt: "抖音精选 MatNoble·数学直觉（抖音号 342052984）分享二维码",
  },
  {
    id: "wechat-channels",
    name: "微信视频号",
    account: "MatNoble",
    handleLabel: "视频号",
    handleValue: "MatNoble",
    copyValue: "MatNoble",
    positioning: "数学科普视频与教学分享",
    qrImage: "/p/wechat.webp",
    qrWidth: 796,
    qrHeight: 960,
    qrAlt: "微信视频号 MatNoble 分享二维码",
  },
  {
    id: "xiaohongshu",
    name: "小红书",
    account: "MatNoble",
    handleLabel: "小红书号",
    handleValue: "742547438",
    copyValue: "742547438",
    positioning: "数学视觉笔记与知识总结",
    qrImage: "/p/xiaohongshu.webp",
    qrWidth: 987,
    qrHeight: 1347,
    qrAlt: "小红书 MatNoble（小红书号 742547438）分享二维码",
    url: "https://www.xiaohongshu.com/user/profile/5590f9bfa75c951aecf6c2fa",
  },
  {
    id: "youtube",
    name: "YouTube",
    account: "@MatNobleMath",
    positioning: "《微积分直觉》长视频、Shorts 与多语字幕",
    url: "https://www.youtube.com/@MatNobleMath",
  },
  {
    id: "bilibili",
    name: "Bilibili",
    account: "MatNoble数学直觉",
    positioning: "《微积分直觉》合集、解题短片与专题内容",
    url: "https://space.bilibili.com/102521524",
  },
];

// Only verified external identity profile URLs representing the person MatNoble.
export const PERSON_SAME_AS: string[] = [
  BRAND_PROFILE.githubUrl,
  "https://www.youtube.com/@MatNobleMath",
  "https://space.bilibili.com/102521524",
  "https://www.xiaohongshu.com/user/profile/5590f9bfa75c951aecf6c2fa",
  BRAND_PROFILE.zhihuUrl,
  BRAND_PROFILE.telegramUrl,
];
