import Link from 'next/link'
import { slug } from 'github-slugger'
interface Props {
  text: string
}

const Tag = ({ text }: Props) => {
  return (
    <Link
      href={`/tags/${slug(text)}`}
      className="inline-block rounded-md border border-primary-200/80 bg-primary-50/70 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-primary-700 transition-colors hover:border-primary-300 hover:bg-primary-100 hover:text-primary-800 dark:border-primary-800/70 dark:bg-primary-950/50 dark:text-primary-300 dark:hover:border-primary-700 dark:hover:bg-primary-900/60 dark:hover:text-primary-200"
    >
      {text.split(' ').join('-')}
    </Link>
  )
}

export default Tag
