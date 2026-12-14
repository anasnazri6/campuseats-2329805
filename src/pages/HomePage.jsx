import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import VendorCard from '../components/VendorCard.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { useVendors } from '../hooks/useVendors'
import { findVendorWithSpecial } from '../services/vendors.js'

function HomePage() {
  const { vendors, loading, error, reload } = useVendors()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  useEffect(() => {
    if (loading || error || searchParams.get('focus') !== 'special') {
      return
    }

    let active = true

    const stop = findVendorWithSpecial(
      vendors,
      (vendor) => {
        if (active && vendor) {
          navigate(`/vendor/${vendor.id}?focus=special`)
        } else if (active && !vendor) {
          window.alert('No active Daily Special is available right now.')
          navigate('/', { replace: true })
        }
      },
      (err) => {
        console.error('Could not find Daily Special:', err)
      }
    )

    return () => {
      active = false
      stop()
    }
  }, [vendors, loading, error, navigate, searchParams])

  if (loading) return <Loading />

  if (error) {
    return <ErrorMessage message={error} onRetry={reload} />
  }

  return (
    <section>
      <h2 className="section-title">Choose a vendor</h2>

      <div className="vendor-grid">
        {vendors.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>
    </section>
  )
}

export default HomePage