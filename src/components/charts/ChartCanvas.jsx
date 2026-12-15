import { useEffect, useRef } from 'react'
import Chart from '../../lib/chart'

export default function ChartCanvas({ config, className = '', ariaLabel }) {
  const canvasRef = useRef(null)
  const chartRef = useRef(null)

  useEffect(() => {
    if (!canvasRef.current) return undefined
    chartRef.current = new Chart(canvasRef.current, config)
    return () => {
      chartRef.current?.destroy()
      chartRef.current = null
    }
  }, [config])

  return <canvas ref={canvasRef} className={className} aria-label={ariaLabel} role="img" />
}
