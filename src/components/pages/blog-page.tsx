'use client';

import { asNumber } from '@/lib/utils';
import { PostPaginatedResult } from '@/models/post';
import { useAppSelector } from '@/store/hooks';
import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import useSWR from 'swr';
import { Loading } from '../ui/loading';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '../ui/empty';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { PLACEHOLDER_IMAGE } from '@/constants/hedobec';

export default function BlogPage() {
  const searchParams = useSearchParams();
  const page = asNumber(searchParams.get('page'), 1);
  const limit = asNumber(searchParams.get('limit'), 9);

  const key = useMemo(() => ['/post', { page, limit }] as const, [page, limit]);
  const { data, isLoading } = useSWR<PostPaginatedResult>(key);
  const { siteContent } = useAppSelector((s) => s.content.content);

  const section1 = siteContent?.blog?.section1 ?? {};
  const posts = data?.posts ?? [];
  const pagination = data?.pagination;

  return (
    <main className="font-['Lexend'] bg-white">
      {/* Hero Section */}
      <section className="px-3 pt-6 md:px-4 md:pt-6">
        <div className="relative min-h-[500px] overflow-hidden rounded-[28px] bg-[#03106d] text-white md:rounded-[36px]">
          <Image
            src="/assets/safety-capability.webp"
            alt="Malrone Blog"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#010a3afa] via-[#03106de0] to-[#03106d38]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020a36b8] to-transparent" />
          <div className="absolute inset-0 opacity-20 bg-[linear-gradient(#ffffff29_1px,transparent_1px),linear-gradient(90deg,#ffffff29_1px,transparent_1px)] bg-[length:84px_84px]" />
          
          <div className="relative z-[2] malrone-section py-20">
            <p className="flex items-center gap-[14px] text-[#d6e5f1] text-[11px] font-semibold tracking-[0.17em] uppercase">
              <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
              Blog & Insights
            </p>
            <h1 className="max-w-[850px] mt-7 text-[clamp(42px,5vw,64px)] font-semibold tracking-[-0.05em] leading-[1.1]">
              Insights &
              <br />
              <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #ffffffc7' }}>
                Updates
              </span>
            </h1>
            <p className="max-w-[610px] mt-6 text-[#d2d9e6] text-[17px] leading-[1.75]">
              Follow updates, project perspectives, and company insights from Malrone Consolidated Limited.
            </p>
          </div>
        </div>
      </section>

      {/* Loading State */}
      {isLoading && (
        <section className="malrone-section py-20 text-center">
          <Loading />
        </section>
      )}

      {/* Empty State */}
      {!isLoading && posts.length === 0 && (
        <section className="malrone-section py-20">
          <Empty>
            <EmptyHeader>
              <EmptyTitle>No articles yet</EmptyTitle>
              <EmptyDescription>
                Check back soon for updates and insights.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </section>
      )}

      {/* Blog Posts Grid */}
      {!isLoading && posts.length > 0 && (
        <section className="malrone-section py-[112px] max-md:py-[90px]">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link 
                key={post.id} 
                href={`/blog/${post.slug}`}
                className="group block"
              >
                <article className="h-full border-2 border-[#d5dee9] rounded-2xl overflow-hidden hover:border-[#00a6d6] hover:shadow-xl transition-all hover:-translate-y-1 bg-white">
                  <div className="relative h-[240px] overflow-hidden bg-[#f2f5f9]">
                    <Image
                      src={post.featuredMedia?.url || PLACEHOLDER_IMAGE}
                      alt={post.featuredMedia?.alt || post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#03106d]/60 to-transparent" />
                  </div>

                  <div className="p-6">
                    {post.publishedAt && (
                      <time className="text-[11px] text-[#6b7586] font-medium uppercase tracking-wider">
                        {new Date(post.publishedAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </time>
                    )}
                    
                    <h2 className="text-[20px] font-semibold text-[#03106d] leading-[1.3] mb-3 mt-2 group-hover:text-[#1645a3] transition-colors">
                      {post.title}
                    </h2>
                    
                    {post.excerpt && (
                      <p className="text-[#596579] text-[14px] leading-[1.7] mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                    )}
                    
                    <span className="inline-flex items-center gap-2 text-[#00a6d6] text-[13px] font-semibold group-hover:gap-3 transition-all">
                      Read article <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {pagination && pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-16">
              {page > 1 && (
                <Link
                  href={`/blog?page=${page - 1}&limit=${limit}`}
                  className="px-6 py-3 border-2 border-[#d5dee9] text-[#03106d] rounded-full hover:border-[#00a6d6] hover:text-[#00a6d6] transition-all font-medium text-[14px]"
                >
                  Previous
                </Link>
              )}
              
              <span className="text-[#6b7586] text-[14px]">
                Page {page} of {pagination.totalPages}
              </span>

              {page < pagination.totalPages && (
                <Link
                  href={`/blog?page=${page + 1}&limit=${limit}`}
                  className="px-6 py-3 bg-[#03106d] text-white rounded-full hover:bg-[#1645a3] transition-all font-medium text-[14px]"
                >
                  Next
                </Link>
              )}
            </div>
          )}
        </section>
      )}
    </main>
  );
}
