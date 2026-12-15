import Chart from 'chart.js/auto'
import { THEME } from './constants'

Chart.defaults.font.family = `"${THEME.font}", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif`
Chart.defaults.color = THEME.neutral[400]
Chart.defaults.plugins.tooltip.backgroundColor = THEME.neutral[900]
Chart.defaults.plugins.tooltip.padding = 10
Chart.defaults.plugins.tooltip.cornerRadius = 8

export default Chart
