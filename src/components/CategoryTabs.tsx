import Link from 'next/link';

export default function CategoryTabs({
  categories,
  active,
}: {
  categories: string[];
  active: string;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((cat) => (
        <Link
          key={cat}
          href={cat === 'All' ? '/' : `/?category=${cat}`}
          className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
            active === cat
              ? 'bg-blue-500 text-white'
              : 'bg-zinc-800 text-zinc-400 hover:text-white'
          }`}
        >
          {cat}
        </Link>
      ))}
    </div>
  );
}