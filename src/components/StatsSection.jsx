import { motion } from 'framer-motion'
import { HiHomeModern, HiUsers, HiCalendarDays } from 'react-icons/hi2'

const stats = [
  {
    value: '150+',
    label: 'Properties Listed',
    description: 'Explore homes across Dwarka and Uttam Nagar.',
    icon: HiHomeModern,
  },
  {
    value: '300+',
    label: 'Happy Families',
    description: 'Helping families move into a place they can call home.',
    icon: HiUsers,
  },
  {
    value: '5+',
    label: 'Years Experience',
    description: 'Local real estate knowledge and personal guidance.',
    icon: HiCalendarDays,
  },
]

export default function StatsSection() {
  return (
    <section className='relative z-10 -mt-3'>
      <div className='grid gap-4 sm:grid-cols-3'>
        {stats.map((item, index) => {
          const Icon = item.icon

          return (
            <motion.article
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className='group flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl sm:p-6'
            >
              <div className='flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-500 transition group-hover:bg-orange-500 group-hover:text-white'>
                <Icon className='h-7 w-7' />
              </div>
              <div className='min-w-0'>
                <p className='text-3xl font-bold leading-none tracking-tight text-slate-950'>{item.value}</p>
                <h2 className='mt-2 text-sm font-semibold text-slate-800'>{item.label}</h2>
                <p className='mt-1 text-xs leading-5 text-slate-500'>{item.description}</p>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
