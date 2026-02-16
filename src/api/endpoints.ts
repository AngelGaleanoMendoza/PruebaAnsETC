export const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const endpoints = {
    users: () => `/users`,
    posts: () => `/posts`,
    postById: (id: number | string) => `/posts/${id}`,
    commentsByPost: (postId: number | string) => `/comments?postId=${postId}`,
} as const;
