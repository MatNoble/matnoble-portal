export type SocialPlatformId =
  | "douyin"
  | "wechat-channels"
  | "xiaohongshu"
  | "youtube"
  | "zhihu"
  | "github";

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

export const ABOUT_SOCIAL_PLATFORMS: SocialPlatformItem[] = [
  {
    id: "douyin",
    name: "抖音精选",
    account: "MatNoble·数学直觉",
    handleLabel: "抖音号",
    handleValue: "342052984",
    copyValue: "342052984",
    positioning: "数学动画、数学思想、解题探索",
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
    positioning: "数学科普、教学分享",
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
    positioning: "数学视觉笔记、知识总结",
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
    positioning: "数学动画与《微积分直觉》系列视频",
    url: "https://www.youtube.com/@MatNobleMath",
  },
  {
    id: "zhihu",
    name: "知乎",
    account: "MatNoble",
    positioning: "数学思考、方法整理与问答",
    url: "https://www.zhihu.com/people/matnoble",
  },
  {
    id: "github",
    name: "GitHub",
    account: "matnoble",
    positioning: "开源项目、LaTeX 模板与教学实验仓库",
    url: "https://github.com/matnoble",
  },
];
