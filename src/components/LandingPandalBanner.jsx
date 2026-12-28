import {
	ArrowUpRight,
	Image as ImageIcon,
	Palette,
	Printer,
} from 'lucide-react';
import { useState } from 'react';
import Placeholder from './Placeholder';
import { serviceMessage, waLinkProps, waUrl } from '../utils/whatsapp';

export const SERVICES = [
	{
		t: 'Ganesh Chaturthi Pandal',
		d: 'Beautifully designed flex banners and decorative visuals created for Ganesh Chaturthi celebrations.',
		m: 'Ganesh Chaturthi Pandal Flex Design',
		image: '/images/pandal/fff.webp',
		tone: '#FF5A1F',
		pos: 'center',
		ratio: '4/5',
		alt: 'Ganesh Chaturthi pandal flex banner design',
	},
	{
		t: 'Pandal Flex Banners',
		d: 'Custom flex designs for Ganesh pandals, welcome banners, event backdrops and festive decorations.',
		m: 'Ganesh Pandal Flex Banner Printing',

		image: '/images/pandal/first.webp',
		tone: '#FFD43B',
		pos: 'top',
		ratio: '4/5',
		alt: 'Custom flex banner design for Ganesh Chaturthi pandal',
	},
	{
		t: 'Creative Festival Designs',
		d: 'Eye-catching graphics and devotional artwork designed to make your Ganesh Utsav celebration special.',
		m: 'Ganesh Chaturthi Creative Designing',
		image: '/images/pandal/dd.webp',
		tone: '#315CFF',
		pos: 'center 30%',
		ratio: '4/5',
		alt: 'Creative festival graphic design for Ganesh Utsav',
	},
];

const serviceIcons = [Printer, Palette, ImageIcon];

export default function LandingPandalBanner() {
	const [activeService, setActiveService] = useState(0);

	return (
		<section
			id='services'
			className='relative px-5 py-20 sm:px-8 sm:py-24 lg:py-28'
		>
			<div className='pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-orange-600/[0.05] blur-[120px]' />

			<div className='relative mx-auto max-w-[1280px]'>
				<div className='mb-12 grid gap-6 md:grid-cols-[1fr_0.7fr] md:items-end'>
					<div>
						<div className='mb-5 flex items-center gap-3'>
							<span className='h-px w-8 bg-orange-500' />
							<span className='text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
								GANESH CHATURTHI SPECIAL
							</span>
						</div>

						<h2 className='max-w-[650px] font-serif text-4xl leading-tight text-[#f5f0e9] sm:text-5xl md:text-6xl'>
							Creating Beautiful
							<br />
							Ganesh{' '}
							<span className='italic text-orange-500'>Pandal Designs.</span>
						</h2>
					</div>
				</div>

				<div className='grid grid-cols-1 gap-5 md:grid-cols-3'>
					{SERVICES.map((service, index) => {
						const Icon = serviceIcons[index % serviceIcons.length];

						return (
							<article
								key={service.t}
								onMouseEnter={() => setActiveService(index)}
								className={`group relative overflow-hidden rounded-2xl border bg-[#11100e] transition-all duration-300 ${
									activeService === index
										? 'border-orange-500/40 shadow-[0_15px_50px_rgba(234,88,12,0.07)]'
										: 'border-white/[0.07] hover:border-orange-500/30'
								}`}
							>
								<div className='relative h-[230px] overflow-hidden bg-[#191612] sm:h-[260px]'>
									<div className='h-full w-full transition duration-700 group-hover:scale-105'>
										<Placeholder item={{ ...service, label: service.t }} />
									</div>

									<div className='absolute inset-0 bg-gradient-to-t from-[#11100e] via-transparent to-black/10' />

									<div className='absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-black/40 text-orange-400 backdrop-blur'>
										<Icon size={20} />
									</div>

									<span className='absolute right-5 top-5 font-serif text-3xl text-white/40'>
										0{index + 1}
									</span>
								</div>

								<div className='relative px-6 pb-7 pt-2 sm:px-7'>
									<h3 className='font-serif text-2xl text-[#f5f0e9] transition group-hover:text-orange-400'>
										{service.t}
									</h3>

									<p className='mt-3 min-h-[70px] text-xs leading-7 text-[#a49a90]'>
										{service.d}
									</p>

									<div className='mt-6 border-t border-white/[0.08] pt-5'>
										<a
											href={waUrl(serviceMessage(service.m))}
											{...waLinkProps}
											aria-label={`Enquire about ${service.t} on WhatsApp`}
											className='inline-flex min-h-[42px] items-center gap-3 text-xs font-bold text-orange-500 transition hover:gap-4 hover:text-orange-400'
										>
											Enquire on WhatsApp
											<ArrowUpRight size={17} />
										</a>
									</div>
								</div>
							</article>
						);
					})}
				</div>
			</div>
		</section>
	);
}
