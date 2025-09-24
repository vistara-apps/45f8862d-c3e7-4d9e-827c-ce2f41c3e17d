'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Calendar, Target } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: 'trend' | 'calendar' | 'target'
  variant?: 'default' | 'moodTrend'
}

export function StatCard({ title, value, subtitle, icon, variant = 'default' }: StatCardProps) {
  const getIcon = () => {
    switch (icon) {
      case 'trend':
        return <TrendingUp className="w-5 h-5" />
      case 'calendar':
        return <Calendar className="w-5 h-5" />
      case 'target':
        return <Target className="w-5 h-5" />
      default:
        return null
    }
  }

  const getVariantStyles = () => {
    switch (variant) {
      case 'moodTrend':
        return 'border-l-4 border-l-accent bg-accent/5'
      default:
        return ''
    }
  }

  return (
    <motion.div
      className={`card ${getVariantStyles()}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            {getIcon()}
            <h3 className="font-semibold text-sm text-subtle">{title}</h3>
          </div>
          <p className="text-2xl font-bold">{value}</p>
          {subtitle && (
            <p className="text-sm text-subtle">{subtitle}</p>
          )}
        </div>
      </div>
    </motion.div>
  )
}

