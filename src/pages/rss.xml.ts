import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const news = await getCollection('news');
  const sorted = news.sort((a, b) => {
    const da = new Date(a.data.date).getTime();
    const db = new Date(b.data.date).getTime();
    return db - da;
  });

  return rss({
    title: 'RoboticsHub - 机器人行业动态',
    description: '机器人行业专业内容平台 - 最新行业动态、技术文章和资源分享',
    site: context.site?.toString() || 'https://robotics-insights.com',
    items: sorted.map((item) => ({
      title: item.data.title,
      pubDate: new Date(item.data.date),
      description: item.body?.slice(0, 300) || item.data.title,
      link: item.data.link || `/news`,
      categories: [item.data.category, item.data.tag].filter(Boolean),
    })),
    customData: `<language>zh-CN</language>`,
  });
}
