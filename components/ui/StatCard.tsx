'use client'

import { ReactNode } from 'react'

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: ReactNode
  trend?: {
    value: number
    isPositive: boolean
  }
  variant?: 'default' | 'moodTrend'
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  variant = 'default'
}: StatCardProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'moodTrend':
        return 'bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20'
      default:
        return 'bg-surface border-subtle'
    }
  }

  return (
    <div className={`rounded-lg border p-4 ${getVariantStyles()}`}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-subtle">{title}</h3>
        {icon && <div className="text-primary">{icon}</div>}
      </div>

      <div className="flex items-baseline space-x-2">
        <span className="text-2xl font-bold text-text">{value}</span>
        {trend && (
          <span className={`text-sm ${
            trend.isPositive ? 'text-green-600' : 'text-red-600'
          }`}>
            {trend.isPositive ? '+' : ''}{trend.value}%
          </span>
        )}
      </div>

      {subtitle && (
        <p className="text-sm text-subtle mt-1">{subtitle}</p>
      )}
    </div>
  )
}

