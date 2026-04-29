import { Component } from '@angular/core';

require('../images/favicon.ico');

@Component({
    selector: 'my-app',
    styles:[require('./App.scss')],
    template: require('./App.html')
})
export class AppComponent {
    public profileTags: string[] = ['产品设计', '前端工程', '创意写作', 'AI探索'];

    public activeTag: string = '全部';

    public blogPosts: any[] = [
        {
            title: '把旧项目改造成高质感作品集首页',
            date: '2026-04-10',
            excerpt: '记录如何通过叙事、动效和色彩层次，让一个技术站点变成有记忆点的个人品牌页面。',
            tags: ['设计', '前端']
        },
        {
            title: '从0到1搭建可复用的博客标签系统',
            date: '2026-03-18',
            excerpt: '用最少的状态管理实现标签筛选、计数与高亮交互，适合个人博客长期维护。',
            tags: ['前端', '工程化']
        },
        {
            title: '高对比视觉的秘密：霓虹与留白的平衡',
            date: '2026-02-26',
            excerpt: '强冲击力不等于信息噪音。分享我在个人网站中使用视觉节奏的具体方法。',
            tags: ['设计']
        },
        {
            title: '每周创作复盘：内容、代码与表达',
            date: '2026-01-30',
            excerpt: '从选题、写作到发布，一套可执行的创作流帮助我持续输出技术博客。',
            tags: ['写作', '工程化']
        }
    ];

    public allTags: string[] = ['全部', '设计', '前端', '工程化', '写作'];

    public selectTag(tag: string): void {
        this.activeTag = tag;
    }

    public getFilteredPosts(): any[] {
        if (this.activeTag === '全部') {
            return this.blogPosts;
        }

        return this.blogPosts.filter((post: any) => post.tags.indexOf(this.activeTag) !== -1);
    }
}
