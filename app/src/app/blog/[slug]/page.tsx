import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb, CtaBand, PostCard } from "@/components/sections/Shared";
import { Chip, Container } from "@/components/ui/Primitives";
import { KangaPlate, KikoiRule } from "@/components/patterns/Patterns";
import { getPost, getPosts } from "@/lib/repository";
import { formatDate } from "@/lib/format";

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const p = await getPost((await params).slug);
  return p ? { title: p.title, description: p.excerpt } : { title: "Post not found" };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const [post, all] = await Promise.all([getPost(slug), getPosts()]);
  if (!post) notFound();
  const more = all.filter((p) => p.slug !== slug).slice(0, 3);
  const body = post.body.length ? post.body : [{ type: "p" as const, text: post.excerpt }];
  return (
    <>
      <article>
        <header className="relative isolate overflow-hidden bg-paper">
          <div aria-hidden="true" className="beads-field absolute inset-0 -z-10 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <Container size="md" className="pb-12 pt-10">
            <Breadcrumb items={[{ href: "/blog", label: "Blog" }, { label: post.title }]} />
            <div className="mt-10 flex flex-wrap gap-2">{post.tags.map((t) => <Chip key={t}>{t}</Chip>)}</div>
            <h1 className="mt-5 text-[2.6rem] leading-[1.03] tracking-[-0.02em] text-ink sm:text-6xl">{post.title}</h1>
            <p className="mt-5 text-xl leading-relaxed text-ink-soft">{post.excerpt}</p>
            <div className="mt-8 flex items-center gap-4 border-y border-sand-2 py-4">
              <span className="bead-ring grid size-12 place-items-center rounded-full p-[3px]"><span className="grid size-full place-items-center rounded-full bg-paper-card font-serif text-lg text-ink">{post.author.name[0]}</span></span>
              <div className="text-sm">
                <p className="font-semibold text-ink">{post.author.name}</p>
                <p className="text-ink-muted">{post.author.role} · {formatDate(post.publishedAt)} · {post.readingMinutes} min read</p>
              </div>
            </div>
          </Container>
        </header>
        <Container size="md" className="pb-20">
          {/* TODO(cms): render rich text or MDX from the Post table here */}
          <div className="prose-cck">
            {body.map((b, i) => {
              if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
              if (b.type === "quote") return <KangaPlate key={i} quote={b.text ?? ""} attribution={post.author.name} className="my-10" />;
              if (b.type === "code") return <pre key={i} className="my-6 overflow-x-auto rounded-[var(--card-radius-media)] bg-night p-5 font-mono text-sm leading-relaxed text-on-dark"><code>{b.text}</code></pre>;
              if (b.type === "list") return <ul key={i}>{b.items?.map((it) => <li key={it}>{it}</li>)}</ul>;
              return <p key={i}>{b.text}</p>;
            })}
          </div>
        </Container>
      </article>
      <KikoiRule />
      <section className="bg-paper-alt py-20">
        <Container>
          <h2 className="text-4xl text-ink">Keep reading</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">{more.map((p) => <PostCard key={p.id} post={p} />)}</div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
