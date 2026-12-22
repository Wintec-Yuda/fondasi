/**
 * MDX membuang dua spasi pertama di setiap baris atribut, termasuk di dalam teks contoh kode.
 * Akibatnya YAML dan kode yang disalin jadi rusak. Plugin remark ini mengembalikan teksnya persis seperti di berkas .mdx.
 */
export default function keepIndentation() {
	return (tree, file) => {
		const source = String(file);
		const visit = (node) => {
			if (!node || typeof node !== "object") return;
			if (Array.isArray(node)) return node.forEach(visit);
			if (node.type === "TemplateElement") {
				node.value.raw = source.slice(node.start, node.end);
				return;
			}
			for (const [key, value] of Object.entries(node)) {
				if (key !== "position" && key !== "loc") visit(value);
			}
		};
		visit(tree);
	};
}
