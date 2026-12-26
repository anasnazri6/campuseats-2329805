
import { Link, useParams, useSearchParams } from 'react-router'
import { useEffect } from 'react'
import { useVendor } from '../hooks/useVendor.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function VendorPage() {
  const { id } = useParams()
  const { vendor, menu, loading, error, fromCache } = useVendor(id)
  const [searchParams] = useSearchParams()

  useEffect(() => {
    if (loading || !searchParams.get('focus')) return

    if (searchParams.get('focus') === 'special') {
      const timer = setTimeout(() => {
        document.getElementById('daily-special')?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        })
      }, 300)

      return () => clearTimeout(timer)
    }
  }, [loading, menu, searchParams])

  if (loading) return <Loading />

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => window.location.reload()}
      />
    )
  }

  if (!vendor) {
    return <p>Vendor not found. <Link to="/">Back to vendors</Link></p>
  }

  const items = menu.map((item) => ({
    ...item,
    vendorName: vendor.name,
    vendorOwnerUid: vendor.ownerUid ?? null,
  }))

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>
      <MenuList items={items} fromCache={fromCache} />
    </section>
  )
}

export default VendorPage
