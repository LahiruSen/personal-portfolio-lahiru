import Image from 'next/image';
import Link from 'next/link';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "2024-07-10" -> "10 Jul 2024" (no locale/timezone surprises)
const formatDate = (iso) => {
  const [year, month, day] = iso.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
};

function BlogCard({ blog, priority = false }) {
  return (
    <div className="border border-[#34343b] hover:border-[#4a4a53] transition-all duration-500 bg-[#28282e] rounded-lg relative group">
      <Link target='_blank' href={blog.url}>
        <div className="h-44 lg:h-52 w-auto cursor-pointer overflow-hidden rounded-t-lg">
          <Image
            src={blog.image}
            height={1080}
            width={1920}
            className='h-full w-full object-cover group-hover:scale-110 transition-all duration-300'
            alt=""
            priority={priority}
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      </Link>
      <div className="p-2 sm:p-3 flex flex-col">
        <p className="text-brand-light text-sm">{formatDate(blog.date)} · Medium</p>
        <Link target='_blank' href={blog.url}>
          <p className='my-2 lg:my-3 cursor-pointer text-lg text-white sm:text-xl font-medium hover:text-brand-light'>
            {blog.title}
          </p>
        </Link>
        <p className='text-sm lg:text-base text-neutral-300 pb-3 lg:pb-6 line-clamp-3'>
          {blog.description}
        </p>
      </div>
    </div>
  );
}

export default BlogCard;
