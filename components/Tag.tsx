import Link from 'next/link'
import { slug } from 'github-slugger'
interface Props {
  text: string
}

const Tag = ({ text }: Props) => {
  return (
    <Link
      href={`/tags/${slug(text)}`}
      className="border-primary-200/80 bg-primary-50/70 text-primary-700 hover:border-primary-300 hover:bg-primary-100 hover:text-primary-800 dark:border-primary-800/70 dark:bg-primary-900/40 dark:text-primary-300 dark:hover:border-primary-700 dark:hover:bg-primary-900/70 dark:hover:text-primary-200 inline-block rounded-md border px-2.5 py-0.5 text-xs font-semibold tracking-wide transition-colors"
    >
      {text.split(' ').join('-')}
    </Link>
  )
}

export default Tag
