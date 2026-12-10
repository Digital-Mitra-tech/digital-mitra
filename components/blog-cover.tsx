import Image from "next/image"

const palettes = [
  { bg: "#5C82A3", fg: "#FFFFFF", accent: "#FFE66D" },
  { bg: "#111111", fg: "#FFFFFF", accent: "#5C82A3" },
  { bg: "#FFE66D", fg: "#111111", accent: "#5C82A3" },
  { bg: "#FF6B6B", fg: "#111111", accent: "#FFFFFF" },
]

function paletteFor(key: string) {
  let hash = 0
  for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0
  return palettes[hash % palettes.length]
}

type Props = {
  title: string
  category?: string | null
  image?: string | null
  /** Extra classes for the <Image> (e.g. hover zoom). */
  imageClassName?: string
  priority?: boolean
  sizes?: string
  /** Show the category as large text on the cover (off where a category badge already overlays it). */
  showLabel?: boolean
}

/**
 * A post's featured image, or a branded cover when the post has none.
 * Must be placed inside a positioned container with a size (it fills it).
 */
export function BlogCover({ title, category, image, imageClassName = "", priority, sizes, showLabel = true }: Props) {
  if (image) {
    return (
      <Image
        src={image}
        alt={title}
        fill
        priority={priority}
        sizes={sizes ?? "(min-width: 1024px) 33vw, 100vw"}
        className={`object-cover ${imageClassName}`}
      />
    )
  }

  const p = paletteFor(category || title)
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-end p-6 overflow-hidden"
      style={{ backgroundColor: p.bg, color: p.fg }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{ backgroundImage: `radial-gradient(${p.fg} 1.5px, transparent 1.5px)`, backgroundSize: "18px 18px" }}
      />
      <div
        className="absolute -right-10 -top-10 w-40 h-40 rounded-full border-[6px] border-black"
        style={{ backgroundColor: p.accent }}
      />
      {showLabel && <span className="relative font-black uppercase tracking-tighter leading-[0.9] text-2xl md:text-3xl max-w-[80%]">
        {category || "Digital Mitra"}
      </span>}
    </div>
  )
}
