import { useState, useEffect, useCallback } from 'react'
import { feedbackService } from '../services/api'

export const useFeedback = (filters = {}) => {
  const [feedbacks, setFeedbacks] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [pagination, setPagination] = useState({})

  const fetchFeedbacks = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const [fbRes, statsRes] = await Promise.all([
        feedbackService.getAll(filters),
        feedbackService.getStats(),
      ])
      setFeedbacks(fbRes.data.data)
      setPagination(fbRes.data.pagination)
      setStats(statsRes.data.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load feedback')
    } finally {
      setLoading(false)
    }
  }, [JSON.stringify(filters)])

  useEffect(() => {
    fetchFeedbacks()
  }, [fetchFeedbacks])

  const submitFeedback = async (data) => {
    const res = await feedbackService.create(data)
    await fetchFeedbacks()
    return res.data
  }

  return { feedbacks, stats, loading, error, pagination, refetch: fetchFeedbacks, submitFeedback }
}
