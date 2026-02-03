// 首页模块相关类型定义

/** 链接项 */
export interface LinkItem {
    to: string;
    text: string;
    show?: boolean; // 是否显示的条件
}

/** 模块卡片数据 */
export interface ModuleCardData {
    icon: string;
    title: string;
    description: string;
    iconColorClass: string;
    links: LinkItem[];
}
