/**
 * Posts Service
 * ----
 * This service provides functions to interact with the posts API.
 * It includes methods to fetch, create, update, and delete posts.
 * 
 * @packageDocumentation
 * @module PostsService
 */

import { supabaseClient } from "@/lib/supabase/client";
import { PostRow, PostInsert } from "@/types";

export const postService = {

    /**
     * fetchAll
     * ----
     * Fetch all posts from supabase.
     * 
     * @returns {Promise<PostRow[]>} A promise that resolves to an array of posts.
     */
    fetchAll: async (): Promise<PostRow[]> => {
        const { data, error } = await supabaseClient
            .from('posts')
            .select('*');

        if (error) {
            throw new Error(`Error fetching posts: ${error.message}`);
        }

        return data || [];
    },
    fetchById: async (id: string): Promise<PostRow | null> => {
        const { data, error } = await supabaseClient
            .from('posts')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            throw new Error(`Error fetching post by id: ${error.message}`);
        }

        return data || null;
    },
    create: async (post: PostInsert): Promise<PostRow> => {
        const { data, error } = await supabaseClient
            .from('posts')
            .insert(post)
            .single();

        if (error) {
            throw new Error(`Error creating post: ${error.message}`);
        }

        return data;
    }
};