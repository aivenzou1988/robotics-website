declare module 'astro:content' {
	interface RenderResult {
		Content: import('astro/runtime/server/index.js').AstroComponentFactory;
		headings: import('astro').MarkdownHeading[];
		remarkPluginFrontmatter: Record<string, any>;
	}
	interface Render {
		'.md': Promise<RenderResult>;
	}

	export interface RenderedContent {
		html: string;
		metadata?: {
			imagePaths: Array<string>;
			[key: string]: unknown;
		};
	}
}

declare module 'astro:content' {
	type Flatten<T> = T extends { [K: string]: infer U } ? U : never;

	export type CollectionKey = keyof AnyEntryMap;
	export type CollectionEntry<C extends CollectionKey> = Flatten<AnyEntryMap[C]>;

	export type ContentCollectionKey = keyof ContentEntryMap;
	export type DataCollectionKey = keyof DataEntryMap;

	type AllValuesOf<T> = T extends any ? T[keyof T] : never;
	type ValidContentEntrySlug<C extends keyof ContentEntryMap> = AllValuesOf<
		ContentEntryMap[C]
	>['slug'];

	/** @deprecated Use `getEntry` instead. */
	export function getEntryBySlug<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		// Note that this has to accept a regular string too, for SSR
		entrySlug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;

	/** @deprecated Use `getEntry` instead. */
	export function getDataEntryById<C extends keyof DataEntryMap, E extends keyof DataEntryMap[C]>(
		collection: C,
		entryId: E,
	): Promise<CollectionEntry<C>>;

	export function getCollection<C extends keyof AnyEntryMap, E extends CollectionEntry<C>>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => entry is E,
	): Promise<E[]>;
	export function getCollection<C extends keyof AnyEntryMap>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => unknown,
	): Promise<CollectionEntry<C>[]>;

	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(entry: {
		collection: C;
		slug: E;
	}): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(entry: {
		collection: C;
		id: E;
	}): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		slug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(
		collection: C,
		id: E,
	): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;

	/** Resolve an array of entry references from the same collection */
	export function getEntries<C extends keyof ContentEntryMap>(
		entries: {
			collection: C;
			slug: ValidContentEntrySlug<C>;
		}[],
	): Promise<CollectionEntry<C>[]>;
	export function getEntries<C extends keyof DataEntryMap>(
		entries: {
			collection: C;
			id: keyof DataEntryMap[C];
		}[],
	): Promise<CollectionEntry<C>[]>;

	export function render<C extends keyof AnyEntryMap>(
		entry: AnyEntryMap[C][string],
	): Promise<RenderResult>;

	export function reference<C extends keyof AnyEntryMap>(
		collection: C,
	): import('astro/zod').ZodEffects<
		import('astro/zod').ZodString,
		C extends keyof ContentEntryMap
			? {
					collection: C;
					slug: ValidContentEntrySlug<C>;
				}
			: {
					collection: C;
					id: keyof DataEntryMap[C];
				}
	>;
	// Allow generic `string` to avoid excessive type errors in the config
	// if `dev` is not running to update as you edit.
	// Invalid collection names will be caught at build time.
	export function reference<C extends string>(
		collection: C,
	): import('astro/zod').ZodEffects<import('astro/zod').ZodString, never>;

	type ReturnTypeOrOriginal<T> = T extends (...args: any[]) => infer R ? R : T;
	type InferEntrySchema<C extends keyof AnyEntryMap> = import('astro/zod').infer<
		ReturnTypeOrOriginal<Required<ContentConfig['collections'][C]>['schema']>
	>;

	type ContentEntryMap = {
		"news": {
"2026-05-19-introducing-openai-for-singapore.md": {
	id: "2026-05-19-introducing-openai-for-singapore.md";
  slug: "2026-05-19-introducing-openai-for-singapore";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-20-an-openai-model-has-disproved-a-central-conjecture-in-discrete-geometry.md": {
	id: "2026-05-20-an-openai-model-has-disproved-a-central-conjecture-in-discrete-geometry.md";
  slug: "2026-05-20-an-openai-model-has-disproved-a-central-conjecture-in-discrete-geometry";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-20-how-ramp-engineers-accelerate-code-review-with-codex.md": {
	id: "2026-05-20-how-ramp-engineers-accelerate-code-review-with-codex.md";
  slug: "2026-05-20-how-ramp-engineers-accelerate-code-review-with-codex";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-20-the-next-phase-of-openais-education-for-countries.md": {
	id: "2026-05-20-the-next-phase-of-openais-education-for-countries.md";
  slug: "2026-05-20-the-next-phase-of-openais-education-for-countries";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-21-adventhealth-advances-whole-person-care-with-openai.md": {
	id: "2026-05-21-adventhealth-advances-whole-person-care-with-openai.md";
  slug: "2026-05-21-adventhealth-advances-whole-person-care-with-openai";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-22-how-virgin-atlantic-ships-faster-with-codex.md": {
	id: "2026-05-22-how-virgin-atlantic-ships-faster-with-codex.md";
  slug: "2026-05-22-how-virgin-atlantic-ships-faster-with-codex";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-22-openai-named-a-leader-in-enterprise-coding-agents-by-gartner.md": {
	id: "2026-05-22-openai-named-a-leader-in-enterprise-coding-agents-by-gartner.md";
  slug: "2026-05-22-openai-named-a-leader-in-enterprise-coding-agents-by-gartner";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-25-openai-grupo-folha-and-grupo-uol-announce-strategic-content-partnership.md": {
	id: "2026-05-25-openai-grupo-folha-and-grupo-uol-announce-strategic-content-partnership.md";
  slug: "2026-05-25-openai-grupo-folha-and-grupo-uol-announce-strategic-content-partnership";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-26--introducing-hiroz---by-zettascale.md": {
	id: "2026-05-26--introducing-hiroz---by-zettascale.md";
  slug: "2026-05-26--introducing-hiroz---by-zettascale";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-26-10-year-history-of-ros-on-the-gopigo3-platform---lyrical-dave-in-process.md": {
	id: "2026-05-26-10-year-history-of-ros-on-the-gopigo3-platform---lyrical-dave-in-process.md";
  slug: "2026-05-26-10-year-history-of-ros-on-the-gopigo3-platform---lyrical-dave-in-process";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-26-2.md": {
	id: "2026-05-26-2.md";
  slug: "2026-05-26-2";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-26-36.md": {
	id: "2026-05-26-36.md";
  slug: "2026-05-26-36";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-26-6004klive229415.md": {
	id: "2026-05-26-6004klive229415.md";
  slug: "2026-05-26-6004klive229415";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-26-ai-dc.md": {
	id: "2026-05-26-ai-dc.md";
  slug: "2026-05-26-ai-dc";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-26-aiai.md": {
	id: "2026-05-26-aiai.md";
  slug: "2026-05-26-aiai";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-26-anthropicmts.md": {
	id: "2026-05-26-anthropicmts.md";
  slug: "2026-05-26-anthropicmts";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-26-deepmind9.md": {
	id: "2026-05-26-deepmind9.md";
  slug: "2026-05-26-deepmind9";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-26-dsakeye20.md": {
	id: "2026-05-26-dsakeye20.md";
  slug: "2026-05-26-dsakeye20";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-26-icra-2026-in-vienna-open-thread.md": {
	id: "2026-05-26-icra-2026-in-vienna-open-thread.md";
  slug: "2026-05-26-icra-2026-in-vienna-open-thread";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-26-mr-slam-mixed-reality-supervision-for-multi-robot-mapping-ros-2-quest-3.md": {
	id: "2026-05-26-mr-slam-mixed-reality-supervision-for-multi-robot-mapping-ros-2-quest-3.md";
  slug: "2026-05-26-mr-slam-mixed-reality-supervision-for-multi-robot-mapping-ros-2-quest-3";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-26-new-synthetic-datasets-for-industrial-bin-picking.md": {
	id: "2026-05-26-new-synthetic-datasets-for-industrial-bin-picking.md";
  slug: "2026-05-26-new-synthetic-datasets-for-industrial-bin-picking";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-26-release-runtime_integrity-v03-alpha-turning-command-to-physical-execution-consis.md": {
	id: "2026-05-26-release-runtime_integrity-v03-alpha-turning-command-to-physical-execution-consis.md";
  slug: "2026-05-26-release-runtime_integrity-v03-alpha-turning-command-to-physical-execution-consis";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-26-ros-deliberation-community-group-meeting---june-1-2026.md": {
	id: "2026-05-26-ros-deliberation-community-group-meeting---june-1-2026.md";
  slug: "2026-05-26-ros-deliberation-community-group-meeting---june-1-2026";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-26-ros-made-easier-now.md": {
	id: "2026-05-26-ros-made-easier-now.md";
  slug: "2026-05-26-ros-made-easier-now";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-27-.md": {
	id: "2026-05-27-.md";
  slug: "2026-05-27-";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-27-36greenlab.md": {
	id: "2026-05-27-36greenlab.md";
  slug: "2026-05-27-36greenlab";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-27-81.md": {
	id: "2026-05-27-81.md";
  slug: "2026-05-27-81";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-27-95ai36.md": {
	id: "2026-05-27-95ai36.md";
  slug: "2026-05-27-95ai36";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-27-ai02.md": {
	id: "2026-05-27-ai02.md";
  slug: "2026-05-27-ai02";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-27-ai2026-ai-partner.md": {
	id: "2026-05-27-ai2026-ai-partner.md";
  slug: "2026-05-27-ai2026-ai-partner";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-27-ai50token.md": {
	id: "2026-05-27-ai50token.md";
  slug: "2026-05-27-ai50token";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
"2026-05-27-deepseekskill2.md": {
	id: "2026-05-27-deepseekskill2.md";
  slug: "2026-05-27-deepseekskill2";
  body: string;
  collection: "news";
  data: InferEntrySchema<"news">
} & { render(): Render[".md"] };
};

	};

	type DataEntryMap = {
		
	};

	type AnyEntryMap = ContentEntryMap & DataEntryMap;

	export type ContentConfig = typeof import("../../src/content/config.js");
}
