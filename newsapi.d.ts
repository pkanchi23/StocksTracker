declare module 'newsapi' {
    interface NewsAPIOptions {
        apiKey?: string;
    }

    interface Source {
        id: string | null;
        name: string;
    }

    interface Article {
        source: Source;
        author: string | null;
        title: string;
        description: string | null;
        url: string;
        urlToImage: string | null;
        publishedAt: string;
        content: string | null;
    }

    interface NewsAPIResponse {
        status: string;
        totalResults: number;
        articles: Article[];
    }

    interface TopHeadlinesParams {
        q?: string;
        sources?: string;
        category?: string;
        language?: string;
        country?: string;
        pageSize?: number;
        page?: number;
    }

    interface EverythingParams {
        q?: string;
        sources?: string;
        domains?: string;
        from?: string;
        to?: string;
        language?: string;
        sortBy?: 'relevancy' | 'popularity' | 'publishedAt';
        pageSize?: number;
        page?: number;
    }

    class NewsAPI {
        constructor(apiKey: string);
        v2: {
            topHeadlines(params: TopHeadlinesParams): Promise<NewsAPIResponse>;
            everything(params: EverythingParams): Promise<NewsAPIResponse>;
        };
    }

    export = NewsAPI;
}
