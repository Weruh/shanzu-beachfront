import { Link } from 'react-router-dom';

function formatCurrency(value) {
  return new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES', maximumFractionDigits: 0 }).format(value ?? 0);
}

export function ApartmentCard({ apartment }) {
  const {
    id,
    name,
    tier,
    final_price: finalPrice,
    private_fee: privateFee,
    addons = [],
    bedrooms,
    sleeps,
    summary,
    image,
  } = apartment;

  return (
    <article className="apartment-card">
      <div className="apartment-card__media">
        <img src={`/${image}`} alt={name} />
        <span className="apartment-card__badge">{tier}</span>
      </div>
      <div className="apartment-card__body">
        <h4 className="apartment-card__title">{name}</h4>
        <p className="text-muted">{summary}</p>
        <div className="apartment-card__meta">
          <span>{bedrooms ?? 1} bedroom{bedrooms > 1 ? 's' : ''}</span>
          <span>Sleeps {sleeps ?? 2}</span>
        </div>
        <div className="apartment-card__rate">
          <span>{formatCurrency(finalPrice)}</span>
          {privateFee ? (
            <small className="text-muted">Includes private fee of {formatCurrency(privateFee)} nightly</small>
          ) : null}
        </div>
        {addons.length ? (
          <ul style={{ fontSize: '0.8rem', color: 'var(--brand-muted)', lineHeight: 1.6, paddingLeft: '1rem' }}>
            {addons.slice(0, 3).map((addon) => (
              <li key={addon}>{addon}</li>
            ))}
          </ul>
        ) : null}
        <div className="apartment-card__actions">
          <Link className="button button--primary" to={`/booking?apartment=${id}`}>
            Reserve Now
          </Link>
          <Link className="button button--outline" to={`/apartments/${id}`}>
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
