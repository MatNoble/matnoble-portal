import { writeFileSync, mkdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { Feed } from 'feed'
import { createContentLoader, type SiteConfig } from 'vitepress'

const baseUrl = 'https://matnoble.top'
const excludedPrefixes = ['/agents/', '/audits/', '/public/', '/superpowers/']

export async function genFeed(config: SiteConfig) {
  const feed = new Feed({
    title: 'MatNoble',
    description: 'MatNoble 个人门户 —— 让数学被看见。融合数学教育、原创数学科普动画与独立开发工具。',
    id: baseUrl,
    link: baseUrl,
    language: 'zh-CN',
    image: `${baseUrl}/logo.svg`,
    favicon: `${baseUrl}/favicon.ico`,
    copyright: 'Copyright (c) 2025-2026 MatNoble',
    author: {
      name: 'MatNoble',
      link: 'https://matnoble.top'
    }
  })

  const posts = await createContentLoader('**/*.md', {
    render: true
  }).load()

  // 过滤索引页、404 和不属于公开站点内容的工程文档。
  const filteredPosts = posts.filter(p =>
    p.url !== '/' &&
    !p.url.endsWith('/') &&
    !p.url.includes('404') &&
    !excludedPrefixes.some(prefix => p.url.startsWith(prefix))
  )

  filteredPosts.sort((a, b) => {
    const dateA = new Date(a.frontmatter.date || Date.now())
    const dateB = new Date(b.frontmatter.date || Date.now())
    return +dateB - +dateA
  })

  for (const { url, frontmatter, html } of filteredPosts) {
    // 尝试获取文件最后修改时间作为日期
    let postDate = frontmatter.date ? new Date(frontmatter.date) : null
    
    if (!postDate) {
      try {
        const filePath = path.join(config.srcDir, url.replace(/^\//, '') + '.md')
        const stats = statSync(filePath)
        postDate = stats.mtime
      } catch (e) {
        postDate = new Date()
      }
    }

    // 规范化为日期精度 (当天零点)
    postDate.setHours(0, 0, 0, 0)

    feed.addItem({
      title: frontmatter.title || '无题',
      id: `${baseUrl}${url}`,
      link: `${baseUrl}${url}`,
      description: frontmatter.description,
      content: html,
      author: [
        {
          name: 'MatNoble',
          link: 'https://matnoble.top'
        }
      ],
      date: postDate
    })
  }

  mkdirSync(config.outDir, { recursive: true })
  writeFileSync(path.join(config.outDir, 'feed.xml'), feed.rss2())
  writeFileSync(path.join(config.outDir, 'atom.xml'), feed.atom1())
}
