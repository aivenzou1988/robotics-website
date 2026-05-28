import { XMLParser } from 'fast-xml-parser';
import fs from 'fs/promises';
import path from 'path';

// RSS 源配置 - 多源备份
const RSS_SOURCES = [
  // 国际源
  {
    name: 'ROS Discourse',
    url: 'https://discourse.ros.org/latest.rss',
    category: '国际',
    fallback: true,
  },
  {
    name: 'Robotics StackExchange',
    url: 'https://robotics.stackexchange.com/feeds',
    category: '国际',
    fallback: true,
  },
  // 国内源
  {
    name: '机器之心',
    url: 'https://www.jiqizhixin.com/rss',
    category: '国内',
    fallback: true,
  },
  {
    name: '36氪',
    url: 'https://36kr.com/feed',
    category: '国内',
    fallback: true,
  },
  {
    name: '量子位',
    url: 'https://www.qbitai.com/feed',
    category: '国内',
    fallback: true,
  },
  // 技术博客
  {
    name: 'OpenAI Blog',
    url: 'https://openai.com/blog/rss.xml',
    category: '国际',
    fallback: true,
  },
];

// 分类映射关键词
const CATEGORY_MAP = {
  '产品发布': ['发布', '推出', '新品', 'unveiled', 'launches', 'introduces', 'announces', 'releases'],
  '融资并购': ['融资', '并购', '投资', 'funding', 'acquisition', 'raised', 'million', 'billion', '融资'],
  '技术突破': ['突破', '算法', '论文', 'research', 'breakthrough', 'algorithm', 'novel', 'new method'],
  '政策解读': ['政策', '法规', '标准', 'policy', 'regulation', 'guideline', 'standard'],
  '行业活动': ['会议', '论坛', '展览', 'conference', 'summit', 'expo', 'event', 'workshop'],
};

function detectCategory(title, summary) {
  const text = (title + ' ' + summary).toLowerCase();
  for (const [cat, keywords] of Object.entries(CATEGORY_MAP)) {
    if (keywords.some(k => text.includes(k.toLowerCase()))) {
      return cat;
    }
  }
  return '综合';
}

function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .substring(0, 80);
}

function formatDate(date) {
  return new Date(date).toISOString().split('T')[0];
}

async function fetchRSS(source) {
  try {
    console.log(`📡 正在抓取: ${source.name}`);
    const response = await fetch(source.url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/rss+xml,application/xml,text/xml,*/*',
      },
      signal: AbortSignal.timeout(20000),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const xml = await response.text();
    
    if (!xml.includes('<') || xml.length < 100) {
      throw new Error('Invalid XML response');
    }

    const parser = new XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: '@_',
      parseTagValue: false,
      trimValues: true,
    });
    
    const data = parser.parse(xml);

    // 处理不同 RSS 格式
    let items = [];
    if (data.rss?.channel?.item) {
      items = data.rss.channel.item;
    } else if (data.feed?.entry) {
      items = data.feed.entry;
    }

    const itemArray = Array.isArray(items) ? items : (items ? [items] : []);

    if (itemArray.length === 0) {
      console.warn(`⚠️  ${source.name} 没有条目`);
      return [];
    }

    return itemArray.slice(0, 8).map(item => {
      const title = item.title?.['#text'] || item.title || '';
      const link = item.link?.['#text'] || item.link?.['@_href'] || item.link || '';
      const description = item.description?.['#text'] || item.description || item.summary || item.content || '';
      const pubDate = item.pubDate || item.published || item.updated || item['dc:date'] || new Date().toISOString();
      
      // 清理 HTML 标签和实体
      const cleanSummary = description
        .replace(/<[^>]*>/g, '')
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&nbsp;/g, ' ')
        .substring(0, 250)
        .trim();

      const finalSummary = cleanSummary.length > 50 ? cleanSummary + '...' : cleanSummary;

      return {
        title: title.trim(),
        summary: finalSummary,
        link: link.trim(),
        date: formatDate(pubDate),
        source: source.name,
        category: detectCategory(title, description),
        tag: source.category,
        auto: true,
      };
    }).filter(item => item.title && item.title.length > 5);

  } catch (error) {
    console.error(`❌ 抓取失败 ${source.name}:`, error.message);
    return [];
  }
}

async function generateMarkdown(news) {
  const slug = generateSlug(news.title);
  const filename = `${news.date}-${slug}.md`;
  
  const content = `---
title: "${news.title.replace(/"/g, '\\"')}"
date: "${news.date}"
category: "${news.category}"
tag: "${news.tag}"
source: "${news.source}"
link: "${news.link}"
auto: true
---

# ${news.title}

> 来源: [${news.source}](${news.link}) | ${news.date} | ${news.category}

${news.summary}

---

*本文档由 RoboticsHub 自动聚合系统生成*
`;

  return { filename, content };
}

async function main() {
  console.log('🤖 RoboticsHub 新闻聚合器启动\n');

  // 确保目录存在
  const newsDir = path.join(process.cwd(), 'src', 'content', 'news');
  await fs.mkdir(newsDir, { recursive: true });

  // 读取已有文件，避免重复
  const existingFiles = await fs.readdir(newsDir).catch(() => []);
  const existingSlugs = new Set(existingFiles.map(f => f.replace(/\.md$/, '')));

  console.log(`📁 已有 ${existingFiles.length} 条新闻\n`);

  // 抓取所有源
  const allNews = [];
  for (const source of RSS_SOURCES) {
    const items = await fetchRSS(source);
    allNews.push(...items);
    
    // 礼貌延迟，避免被封
    if (RSS_SOURCES.indexOf(source) < RSS_SOURCES.length - 1) {
      await new Promise(r => setTimeout(r, 1500));
    }
  }

  console.log(`\n📰 本次共抓取 ${allNews.length} 条新闻`);

  // 去重并保存
  let newCount = 0;
  let skipCount = 0;
  
  for (const news of allNews) {
    if (!news.title || news.title.length < 10) continue;
    
    const slug = `${news.date}-${generateSlug(news.title)}`;
    
    if (existingSlugs.has(slug)) {
      skipCount++;
      continue;
    }

    try {
      const { filename, content } = await generateMarkdown(news);
      await fs.writeFile(path.join(newsDir, filename), content, 'utf-8');
      console.log(`✅ 新增: ${news.title.substring(0, 60)}...`);
      newCount++;
    } catch (err) {
      console.error(`❌ 保存失败: ${err.message}`);
    }
  }

  console.log(`\n🎉 完成!`);
  console.log(`   新增: ${newCount} 条`);
  console.log(`   跳过: ${skipCount} 条 (已存在)`);
  console.log(`   总计: ${existingFiles.length + newCount} 条`);
}

main().catch(console.error);
