import type { JsonLdObject } from "@/lib/seo";

type JsonLdNode = JsonLdObject | null | undefined | false;

interface JsonLdProps {
  /**
   * One schema.org object, or several. Falsy entries are skipped, so a page can write
   * `data={[collectionPageJsonLd(…), products.length > 0 && itemListJsonLd(…)]}`.
   */
  data: JsonLdNode | ReadonlyArray<JsonLdNode>;
}

/**
 * JSON.stringify does not make a string safe inside <script>: copy containing "</script>"
 * or "<!--" would end or derail the element. Escaping every "<" as < closes that
 * door and still parses back to the same JSON.
 */
function serialize(node: JsonLdObject): string {
  return JSON.stringify(node).replace(/</g, "\\u003c");
}

/**
 * Structured data for search engines, as native `<script type="application/ld+json">`
 * elements — one per object, each complete with its own @context. Server-safe; renders
 * nothing visible, so it can sit anywhere in a page.
 *
 * (A plain <script>, not next/script: this is a data block, not code to load or run.)
 */
export function JsonLd({ data }: JsonLdProps) {
  const list: ReadonlyArray<JsonLdNode> = Array.isArray(data) ? data : [data];
  const nodes = list.filter((node): node is JsonLdObject => Boolean(node));

  return (
    <>
      {nodes.map((node, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serialize(node) }}
        />
      ))}
    </>
  );
}
