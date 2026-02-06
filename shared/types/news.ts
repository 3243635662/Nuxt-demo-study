export interface NewsItem {
    extra: Record<string, any>;
    hot_value: string;
    index: number;
    title: string;
    url: string;
}

export interface NewsResponse {
    list: NewsItem[];
    type: string;
    update_time: string;
}