import { Link } from 'react-router-dom'

const FALLBACK_PROPERTY_IMAGE =
  'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1100&q=80'

export default function PropertyCard({ property }) {
  function handleImageError(event) {
    const image = event.currentTarget
    image.onerror = null
    image.src = FALLBACK_PROPERTY_IMAGE
  }

  return (
    <article className='property-card'>
      <img
        src={property.image || FALLBACK_PROPERTY_IMAGE}
        alt={property.title}
        loading='lazy'
        decoding='async'
        onError={handleImageError}
      />
      <div className='property-copy'>
        <div>
          <p className='property-tag'>{property.category}</p>
          <h3>{property.title}</h3>
          <p className='property-location'>{property.location}</p>
        </div>

        <div className='property-footer'>
          <div>
            <strong>{property.price}</strong>
            <p>{property.area}</p>
          </div>
          <Link className='button button-sm' to={`/properties/${property.id}`}>
            View Details
          </Link>
        </div>
      </div>
    </article>
  )
}
