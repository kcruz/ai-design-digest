import type { Post } from "@/types";

const PH_API = "https://api.producthunt.com/v2/api/graphql";

const TODAY_QUERY = `
  query {
    posts(order: VOTES, postedAfter: "${new Date(Date.now() - 86400000).toISOString()}") {
      edges {
        node {
          id
          name
          tagline
          description
          url
          votesCount
          commentsCount
          topics {
            edges {
              node {
                name
              }
            }
          }
        }
      }
    }
  }
`;

export async function fetchProductHuntPosts(limit = 10): Promise<Post[]> {
  const res = await fetch(PH_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.PRODUCT_HUNT_ACCESS_TOKEN}`,
    },
    body: JSON.stringify({ query: TODAY_QUERY }),
  });

  if (!res.ok) return [];

  const data = await res.json();
  const edges = data?.data?.posts?.edges ?? [];

  return edges.slice(0, limit).map((edge: any) => {
    const p = edge.node;
    return {
      id: `ph-${p.id}`,
      source: "producthunt" as const,
      sourceName: "Product Hunt",
      title: p.name,
      summary: p.description ?? p.tagline ?? "No description available.",
      url: p.url,
      fetchedAt: new Date().toISOString(),
    };
  });
}
