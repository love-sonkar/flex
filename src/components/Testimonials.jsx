import { REVIEWS } from '../data/reviews';
import { MSG } from '../data/business';
import { waUrl, waLinkProps } from '../utils/whatsapp';
const Card = ({ r }) => (
	<figure className='rc' lang='hi'>
		{r.rating ? (
			<div className='st' role='img' aria-label={`5 में से ${r.rating} सितारे`}>
				{'★'.repeat(r.rating)}
				<span className='off'>{'★'.repeat(5 - r.rating)}</span>
			</div>
		) : null}
		<blockquote>{r.text}</blockquote>
		<cite>{r.name}</cite>
	</figure>
);
export default function Testimonials() {
	const hasDummy = REVIEWS.some((r) => r.dummy);
	return (
		<section className='alt' id='reviews'>
			<div className='wrap'>
				<div className='hd'>
					<span className='eb'>Customer Experiences</span>
					<h2>Experiences That Matter</h2>
				</div>
			</div>
			{REVIEWS.length ? (
				<>
					<div
						className='mq'
						role='region'
						aria-label='ग्राहक समीक्षाएँ'
						tabIndex={0}
					>
						<div className='mq-track'>
							{REVIEWS.map((r) => (
								<Card key={r.name} r={r} />
							))}
							<div className='mq-dup' aria-hidden='true'>
								{REVIEWS.map((r) => (
									<Card key={r.name} r={r} />
								))}
							</div>
						</div>
					</div>
				</>
			) : (
				<div className='wrap'>
					<div className='rempty'>
						<p>Your experience could be featured here.</p>
						<a className='btn or' href={waUrl(MSG.review)} {...waLinkProps}>
							Share Your Experience
						</a>
					</div>
				</div>
			)}
		</section>
	);
}
