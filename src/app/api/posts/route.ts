/**
 * Post API Routes (GET, POST)
 * ----
 * This module handles the API routes for posts, including fetching and creating posts.
 * 
 * It provides endpoints for retrieving all posts and adding new posts to the database.
 * 
 * @packageDocumentation
 * @module PostsAPI
 */
import { NextResponse, NextRequest } from "next/server";
import { postService } from "@/services/posts.service";
import { PostRow } from "@/types/tables.interfaces";
import { PostInsert } from "@/types";

/**
 * GET
 * ----
 * Handle GET request to fetch all posts
 * 
 * @param req The incoming request object
 */
export const GET = async () => {
    try {
        const posts: PostRow[] = await postService.fetchAll();
        return NextResponse.json(posts);
    } catch (error) {
        return NextResponse.json(
            { error: error instanceof Error ? error.message : "Failed to fetch posts" },
            { status: 500 }
        );
    }
};

export const POST = async (req: NextRequest) => {
    let body: unknown;
    const payload = body as { content?: unknown };

    if (typeof payload.content !== "string" || payload.content.trim().length === 0) {
        return NextResponse.json({ error: "Post content is required" }, { status: 400 });
    }

    const postPayload = body as PostInsert;

    try {
        const post: PostRow = await postService.create(postPayload);

        if (!post) {
            return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
        }

        return NextResponse.json(post, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { error: error instanceof Error ? error.message : "Failed to create post" },
            { status: 500 }
        );
    }
};