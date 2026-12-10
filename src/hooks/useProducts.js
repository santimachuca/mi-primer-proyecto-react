import { useEffect, useState } from 'react'
import { friendlyError, getProduct, getProducts } from '../services/store'
export default function useProducts(category, id, reload = 0) {
  const [result, setResult] = useState({
    data: id ? null : [],
    loading: true,
    error: '',
  })
  useEffect(() => {
    let active = true
    const request = id ? getProduct(id) : getProducts(category)
    request
      .then((data) => {
        if (active) setResult({ data, loading: false, error: '' })
      })
      .catch((error) => {
        if (active)
          setResult({
            data: id ? null : [],
            loading: false,
            error: friendlyError(error),
          })
      })
    return () => {
      active = false
    }
  }, [category, id, reload])
  return result
}
