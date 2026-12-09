import Link from 'next/link'
import { slug } from 'github-slugger'
interface Props {
  text: string
}

const Tag = ({ text }: Props) => {
  return (
    <Link
      href={`/tags/${slug(text)}`}
      className="text-brand-dark dark:bg-brand-dark/50 dark:text-brand-light mr-3 rounded-full bg-[#dbe9f3] px-2.5 py-0.5 text-sm font-medium uppercase"
    >
      {text.split(' ').join('-')}
    </Link>
  )
}

export default Tag
