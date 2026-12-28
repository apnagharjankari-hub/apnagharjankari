import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { properties } from '../Data/properties.js'
import PropertyCard from '../components/PropertyCard.jsx'

function amountToRupees(number, unit = '') {
  const value = Number(number)
  if (!Number.isFinite(value)) return null

  const normalizedUnit = unit.toLowerCase()
  if (['cr', 'crore', 'crores'].includes(normalizedUnit)) return value * 10000000
  if (['l', 'lac', 'lacs', 'lakh', 'lakhs'].includes(normalizedUnit)) return value * 100000
  if (normalizedUnit === 'k') return value * 1000
  return value
}

function parseBudgetRange(value) {
  const matches = [...value.matchAll(/(\d+(?:\.\d+)?)\s*(crores?|cr|lakhs?|lacs?|lac|l|k)?/gi)]
  if (matches.length === 0) return null

  const amounts = matches
    .map((match) => amountToRupees(match[1], match[2] || ''))
    .filter((amount) => amount !== null)

  if (amounts.length === 0) return null

  if (amounts.length >= 2) {
    return {
      minimum: Math.min(amounts[0], amounts[1]),
      maximum: Math.max(amounts[0], amounts[1]),
    }
  }

  return { minimum: 0, maximum: amounts[0] }
}

function getPropertyPrice(property) {
  const match = property.price.match(/(\d+(?:\.\d+)?)\s*(crores?|cr|lakhs?|lacs?|lac|l|k)?/i)
  return match ? amountToRupees(match[1], match[2] || '') : null
}

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams()
  const location = searchParams.get('location') || ''
  const type = searchParams.get('type') || ''
  const budget = searchParams.get('budget') || ''

  const budgetRange = useMemo(() => (budget.trim() ? parseBudgetRange(budget) : null), [budget])
  const invalidBudget = Boolean(budget.trim()) && !budgetRange

  const filteredProperties = useMemo(() => {
    if (invalidBudget) return []

    return properties.filter((property) => {
      const searchableText = `${property.title} ${property.location}`.toLowerCase()
      const matchesLocation = !location || searchableText.includes(location.toLowerCase())
      const matchesType =
        !type ||
        property.category.toLowerCase() === type.toLowerCase() ||
        property.title.toLowerCase().includes(type.toLowerCase())

      const price = getPropertyPrice(property)
      const matchesBudget =
        !budgetRange ||
        (price !== null && price >= budgetRange.minimum && price <= budgetRange.maximum)

      return matchesLocation && matchesType && matchesBudget
    })
  }, [location, type, budgetRange, invalidBudget])

  const hasFilters = Boolean(location || type || budget)

  function clearFilters() {
    setSearchParams({})
  }

  return (
    <section className='section property-page'>
      <div className='section-head'>
        <p className='eyebrow'>{hasFilters ? 'Your search results' : 'Property listings'}</p>
        <h2>{hasFilters ? 'Homes matching your search' : 'Available homes for sale'}</h2>
        <p className='mt-3 text-sm text-slate-600'>
          {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'} found
          {location ? ` in/near ${location}` : ''}
          {type ? ` • ${type}` : ''}
          {budget ? ` • Budget: ${budget}` : ''}
        </p>
      </div>

      {hasFilters && (
        <div className='mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4'>
          <p className='text-sm text-slate-600'>Search filters are applied to the available listings.</p>
          <button
            type='button'
            onClick={clearFilters}
            className='rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-400 hover:text-orange-600'
          >
            Clear filters
          </button>
        </div>
      )}

      {invalidBudget && (
        <p role='alert' className='mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800'>
          Please enter a budget such as 50L, 1Cr, or 50L - 1.5Cr.
        </p>
      )}

      {filteredProperties.length > 0 ? (
        <div className='property-grid full-grid'>
          {filteredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className='rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center'>
          <h3 className='text-xl font-semibold text-slate-900'>No matching properties found</h3>
          <p className='mt-2 text-sm text-slate-600'>
            Try another location, property type or budget to see more listings.
          </p>
          {hasFilters && (
            <button
              type='button'
              onClick={clearFilters}
              className='mt-5 rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-400'
            >
              View all properties
            </button>
          )}
        </div>
      )}
    </section>
  )
}
