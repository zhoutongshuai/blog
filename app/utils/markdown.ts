import MarkdownIt from 'markdown-it'
import markdownItAnchor from 'markdown-it-anchor'
import hljs from 'highlight.js'

// TOC 目录项类型
export interface TocItem {
  id: string
  level: number
  title: string
}

// 初始化 markdown-it 实例
const md = new MarkdownIt({
  html: false, // 关闭html，防 XSS
  linkify: true,
  typographer: true,
  highlight: function (str: string, lang: string): string {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return hljs.highlight(str, { language: lang }).value;
      } catch (__) {}
    }
    return "";
  },
})

// 锚点ID 计数器
let uniqueId = 0

// 注册生成锚点
md.use(markdownItAnchor, {
  slugify: () => {
    uniqueId++
    return `title-${uniqueId}`
  },
  level: [1, 2, 3, 4],
  permalink: false,
})

// 从 tokens 中提取 TOC
type MarkdownToken = ReturnType<typeof md.parse>[number]

const extractToc = (tokens: MarkdownToken[]): TocItem[] => {
  return tokens
    .filter((token) => token.type === 'heading_open')
    .map((headingToken) => {
      const index = tokens.indexOf(headingToken)
      const nextToken = tokens[index + 1]
      const title = nextToken?.content ?? ''
      const id = headingToken.attrGet('id') ?? ''
      const level = parseInt(headingToken.tag.charAt(1), 10)

      return { id, level, title }
    })
}

// 解析 Markdown（返回 html + 类型安全的 toc）
export const parseMarkdown = (mdText: string): { html: string, toc: TocItem[]} => {
  // 重置 ID 计数器
  uniqueId = 0

  const tokens = md.parse(mdText, {})
  const html = md.renderer.render(tokens, md.options, {})
  const toc = extractToc(tokens)

  return { html, toc }
}