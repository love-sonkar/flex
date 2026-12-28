import { MSG } from '../data/business';
import { HERO } from '../data/services';
import { waUrl, waLinkProps } from '../utils/whatsapp';
import Placeholder from './Placeholder';

export default function Hero() {
	return (
		<section id='home' class='home' style={{ paddingBlock: 0 }}>
			<div className='wrap hero'>
				<div>
					<p className='br'>YUVRAJ ADVERTISING &amp; FLEX PRINTING</p>
					<p className='cat'>Flex Printing &amp; Advertising · Kurud</p>
					<h1 aria-label='Your Ideas. Our Creativity. Printed to Impress.'>
						{['Your Ideas.', 'Our Creativity.', 'Printed to Impress.'].map(
							(t) => (
								<span className='l' key={t} aria-hidden='true'>
									<span>{t}</span>
								</span>
							),
						)}
					</h1>
					<p className='d'>
						From eye-catching flex banners to creative posters and advertising
						designs, we bring your ideas to life through printing and visual
						creativity.
					</p>
					<div className='cr'>
						<a className='btn or' href={waUrl(MSG.hero)} {...waLinkProps}>
							Contact Us
						</a>
						<a className='btn ol' href='#services'>
							Explore Our Services
						</a>
					</div>
				</div>
			</div>
		</section>
	);
}
