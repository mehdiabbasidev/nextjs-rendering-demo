export function LinesBox({ lines }: { lines: string[] }) {
  return (
    <pre className="bg-gray-100 rounded p-3 text-xl border border-gray-300 mt-4 whitespace-pre-wrap font-sans">
      {lines.join("\n")}
    </pre>
  );
}
