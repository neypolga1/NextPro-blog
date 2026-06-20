'use server'

import z from "zod";
import { blogSchema } from "./schemas/blog";
import { api } from "@/convex/_generated/api";
import { redirect } from "next/navigation";
import { fetchAuthMutation } from "@/lib/auth-server";
import { updateTag } from "next/cache";



export async function createPost(values: z.infer<typeof blogSchema>) {


    try {
        const parsed = blogSchema.safeParse(values);
        if (!parsed.success) {
            throw new Error('Something went wrong');
        }
        const imageUrl = await fetchAuthMutation(api.posts.generateImageUrl)
        const uploadResult = await fetch(imageUrl, {
            method: 'POST',
            headers: {
                'Content-Type': parsed.data.image.type,
            },
            body: parsed.data.image
        })

        if (!uploadResult.ok) {
            return {
                error: "Failed to upload image"
            }
        }
        const { storageId } = await uploadResult.json();

        await fetchAuthMutation(api.posts.createPost, {
            title: parsed.data.title,
            body: parsed.data.content,
            storageImageId: storageId,
        });


    } catch (error) {
        console.error(error);
        return {
            error: "Failed to create post"
        }
    }
    updateTag('blog');
    return redirect('/blog');
}