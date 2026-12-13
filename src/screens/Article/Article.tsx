'use client';

import { Article } from "@/components/layouts";
import { Footer, Navbar } from "@/components/templates";
import type { Article as ArticleType } from "../../../sanity";

interface ArticleScreenProps {
   articleSlug: string;
   initialArticle?: ArticleType | null;
}

export default function ArticleScreen({ articleSlug, initialArticle }: ArticleScreenProps) {
    return (
        <>
            <Navbar />
            <Article articleSlug={articleSlug} initialArticle={initialArticle} />
            <Footer />
        </>
    )
}