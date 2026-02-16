import { http } from './http';
import { endpoints } from './endpoints';

export type User = {
    id: number;
    name: string;
    username: string;
    email: string;
};

export type Post = {
    userId: number;
    id?: number;
    title: string;
    body: string;
};

export type Comment = {
    postId: number;
    id: number;
    name: string;
    email: string;
    body: string;
};

export const api = {
    getUsers: () => http<User[]>(endpoints.users()),
    getPosts: () => http<Post[]>(endpoints.posts()),
    addPost: (payload: Post) => http<Post>(endpoints.posts(), { method: 'POST', body: payload }),
    updatePost: (id: number, payload: Post) =>
        http<Post>(endpoints.postById(id), { method: 'PUT', body: payload }),
    getCommentsByPost: (postId: number) => http<Comment[]>(endpoints.commentsByPost(postId)),
};
