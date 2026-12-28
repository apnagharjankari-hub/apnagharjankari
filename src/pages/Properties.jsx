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

function extractAmounts(value) {
  const matches = value.match(/\d+(?:\.\d+)?\s*(?:crores?|cr|lakhs?|lacs?|lac|l|k)?/gi) || []

  return matches
    .map((match) => {
      const parts = match.trim().match(/^(\d+(?:\.\d+)?)\s*(crores?|cr|lakhs?|lacs?|lac|l|k)?$/i)
      return parts ? amountToRupees(parts[1], parts[2] || '') : null
    })
    .filter((amount) => amount !== null)
}

function parseBudgetRange(value) {
  const amounts = extractAmounts(value)

  if (amounts.length >= 2) {
    return {
      minimum: Math.min(amounts[0], amounts[1]),
      maximum: Math.max(amounts[0], amounts[1]),
    }
  }

  if (amounts.length === 1) {
    return { minimum: 0, maximum: amounts[0] }
  }

  return null
}

function getPropertyPrice(property) {
  if (typeof property.price !== 'string') return null
  const amounts = extractAmounts(property.price)
  return amounts.length ? amounts[0] : null
}

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams()
  const location = searchParams.get('location') || ''
  const type = searchParams.get('type') || ''
  const budget = searchParams.get('budget') || ''

  const budgetRange = useMemo(
    () => (budget.trim() ? parseBudgetRange(budget) : null),
    [budget],
  )
  const invalidBudget = Boolean(budget.trim()) && !budgetRange
  const hasFilters = Boolean(location || type || budget)

  const filteredProperties = useMemo(() => {
    if (invalidBudget || !Array.isArray(properties)) return []

    return properties.filter((property) => {
      if (!property || typeof property !== 'object') return false

      const title = typeof property.title === 'string' ? property.title : ''
      const area = typeof property.location === 'string' ? property.location : ''
      const category = typeof property.category === 'string' ? property.category : ''
      const searchableText = `${title} ${area}`.toLowerCase()

      const matchesLocation =
        !location || searchableText.includes(location.trim().toLowerCase())

      const matchesType =
        !type ||
        category.toLowerCase() === type.trim().toLowerCase() ||
        title.toLowerCase().includes(type.trim().toLowerCase())

      const price = getPropertyPrice(property)
      const matchesBudget =
        !budgetRange ||
        (price !== null &&
          price >= budgetRange.minimum &&
          price <= budgetRange.maximum)

      return matchesLocation && matchesType && matchesBudget
    })
  }, [location, type, budgetRange, invalidBudget])

  function clearFilters() {
    setSearchParams({})
  }

  return (
    <section className='section property-page min-h-[55vh]'>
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
          <p className='text-sm text-slate-600'>Your search filters are active.</p>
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
          We could not read that budget. Try 50L, 1Cr, or 50L - 1.5Cr.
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
            {invalidBudget
              ? 'Check the budget format and search again.'
              : 'Try another location, property type or budget to see more listings.'}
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
