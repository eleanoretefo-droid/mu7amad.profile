import { motion } from 'framer-motion'

type NeonTitleProps = {
  name: string
}

export default function NeonTitle({ name }: NeonTitleProps) {
  return (
    <div className="neon-title-wrapper">
      <motion.h1
        className="neon-text"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: 'easeOut' }}
      >
        {name}
      </motion.h1>
      <motion.p
        className="subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
      >
        طالب بكلية حاسبات ومعلومات — جامعة النيل
      </motion.p>
    </div>
  )
}

