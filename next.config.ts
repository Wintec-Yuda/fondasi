import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Kartu lama dipindah: relasi ke Core ERD, sisanya jadi Constraint & tipe data.
  async redirects() {
    return [{ source: "/database/schema-design", destination: "/database/constraints", permanent: true }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({
	// Plugin harus berupa string (syarat Turbopack), jadi plugin sendiri ditulis dengan alamat lengkapnya.
	options: { remarkPlugins: ["remark-gfm", path.join(process.cwd(), "src/mdx/keep-indentation.mjs")] },
});

export default withMDX(nextConfig);
