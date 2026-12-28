import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
	ArrowDown,
	ArrowRight,
	ArrowUpRight,
	Check,
	Image as ImageIcon,
	MapPin,
	MessageCircle,
	Palette,
	Printer,
	Sparkles,
	Star,
	Navigation,
	Quote,
} from 'lucide-react';

import Placeholder from '../components/Placeholder';
import { MSG } from '../data/business';
import { SERVICES } from '../data/services';
import { serviceMessage, waLinkProps, waUrl } from '../utils/whatsapp';
import { REVIEWS } from '../data/reviews';

const highlights = [
	'Creative Design',
	'Quality Printing',
	'Business Advertising',
];

const serviceIcons = [Printer, Palette, ImageIcon];

const processSteps = [
	{
		number: '01',
		title: 'Imagine',
		description:
			'Tell us your idea, your requirements and what you want your brand to communicate.',
		icon: Sparkles,
	},
	{
		number: '02',
		title: 'Design',
		description:
			'We bring your vision to life with creative designs made to capture attention.',
		icon: Palette,
	},
	{
		number: '03',
		title: 'Create',
		description:
			'From design to final print, we help turn your ideas into something tangible.',
		icon: Printer,
	},
];

const latestDesigns = [
	{
		id: 1,
		title: 'Creative Advertising',
		category: 'Creative Design',
		image:
			'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=900&q=85',
	},
	{
		id: 2,
		title: 'Promotional Displays',
		category: 'Banner Design',
		image:
			'https://images.unsplash.com/photo-1504274066651-8d31a536b11a?w=900&q=85',
	},
	{
		id: 3,
		title: 'Business Branding',
		category: 'Branding',
		image:
			'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&q=85',
	},
];

const mapsUrl =
	'https://www.google.com/maps/place/Yuvraj+advertising+and+Flex+Printing/@20.8316899,81.7135127,17z/data=!3m1!4b1!4m6!3m5!1s0x3a2f335a31817e21:0xbbdd7045b54cd98d!8m2!3d20.8316899!4d81.7160876!16s%2Fg%2F11y3141sm4';

export default function LandingPage() {
	const [activeService, setActiveService] = useState(0);

	return (
		<main className='overflow-hidden bg-[#090909] text-white'>
			{/* HERO */}
			<section
				id='home'
				className='relative isolate min-h-[680px] overflow-hidden border-b border-white/[0.06] lg:min-h-[760px]'
			>
				<div className='pointer-events-none absolute inset-0 -z-10'>
					<div className='absolute -right-40 top-0 h-[550px] w-[550px] rounded-full bg-orange-600/[0.10] blur-[140px]' />
					<div className='absolute -left-40 bottom-0 h-[450px] w-[450px] rounded-full bg-orange-500/[0.06] blur-[130px]' />

					<div
						className='absolute inset-0 opacity-[0.035]'
						style={{
							backgroundImage:
								'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)',
							backgroundSize: '55px 55px',
						}}
					/>
				</div>

				<div className='mx-auto grid min-h-[680px] max-w-[1280px] items-center gap-12 px-5 py-20 sm:px-8 lg:min-h-[760px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-12'>
					<div className='relative z-10'>
						<div className='mb-7 inline-flex items-center gap-3 rounded-full border border-orange-500/20 bg-orange-500/[0.07] px-4 py-2'>
							<span className='relative flex h-2 w-2'>
								<span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-500 opacity-60' />
								<span className='relative inline-flex h-2 w-2 rounded-full bg-orange-500' />
							</span>

							<span className='text-[10px] font-bold uppercase tracking-[2px] text-orange-400'>
								Yuvraj Advertising & Flex Printing
							</span>
						</div>

						<p className='mb-5 text-xs font-semibold uppercase tracking-[3px] text-[#a49a8d]'>
							Flex Printing · Designing · Advertising
						</p>

						<h1 className='max-w-[750px] font-serif text-[48px] font-medium leading-[1.08] tracking-tight text-[#f5f0e9] sm:text-6xl md:text-7xl xl:text-[82px]'>
							Your Ideas.
							<br />
							Our Creativity.
							<br />
							<span className='italic text-orange-500'>
								Printed to Impress.
							</span>
						</h1>

						<p className='mt-7 max-w-[510px] text-sm leading-8 text-[#aaa39a] sm:text-base'>
							From eye-catching flex banners to creative posters and impactful
							advertising, we turn your ideas into visuals that make your brand
							impossible to ignore.
						</p>

						<div className='mt-9 flex flex-col gap-3 sm:flex-row'>
							<a
								href={waUrl(MSG.hero)}
								{...waLinkProps}
								className='inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-orange-600 px-8 py-4 text-sm font-bold text-white shadow-[0_10px_35px_rgba(234,88,12,0.20)] transition duration-300 hover:-translate-y-1 hover:bg-orange-500'
							>
								<MessageCircle size={18} />
								Contact Us
								<ArrowUpRight size={17} />
							</a>

							<a
								href='#services'
								className='inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-8 py-4 text-sm font-semibold text-white transition hover:border-orange-500/50 hover:bg-orange-500/10'
							>
								Explore Services
								<ArrowDown size={16} />
							</a>
						</div>

						<div className='mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/[0.08] pt-7'>
							{highlights.map((item) => (
								<div key={item} className='flex items-center gap-2'>
									<Check size={14} className='text-orange-500' />
									<span className='text-[11px] font-medium text-[#b7afa5]'>
										{item}
									</span>
								</div>
							))}
						</div>
					</div>

					{/* HERO BRAND VISUAL */}
					<div className='relative mx-auto w-full max-w-[550px] lg:ml-auto'>
						<div className='absolute -inset-5 rounded-[40px] bg-orange-600/[0.07] blur-3xl' />

						<div className='relative overflow-hidden rounded-[28px] border border-white/10 bg-[#11100e] p-5 shadow-2xl sm:p-8'>
							<div className='mb-6 flex items-center justify-between'>
								<div>
									<p className='text-[9px] font-bold uppercase tracking-[3px] text-orange-500'>
										CREATIVE STUDIO
									</p>
									<p className='mt-1 text-xs text-[#aaa39a]'>
										Ideas into reality
									</p>
								</div>

								<div className='flex h-10 w-10 items-center justify-center rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-500'>
									<Sparkles size={19} />
								</div>
							</div>

							<div className='relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.06] bg-[#f5f1eb] px-5 py-10 sm:min-h-[370px]'>
								<div className='absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.10),transparent_65%)]' />

								<img
									src='/logo/biglogo.png'
									alt='Yuvraj Advertising and Flex Printing logo'
									className='relative z-10 h-auto max-h-[270px] w-full max-w-[390px] object-contain sm:max-h-[320px]'
								/>
							</div>

							<div className='mt-6 grid grid-cols-3 divide-x divide-white/10'>
								{[
									['01', 'DESIGN'],
									['02', 'PRINT'],
									['03', 'CREATE'],
								].map(([number, label]) => (
									<div key={number} className='px-3 text-center'>
										<p className='font-serif text-2xl text-orange-500'>
											{number}
										</p>
										<p className='mt-1 text-[9px] font-bold tracking-[2px] text-[#9b9186]'>
											{label}
										</p>
									</div>
								))}
							</div>
						</div>

						<div className='absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#191612] px-4 py-3 shadow-xl sm:-left-8 sm:px-5 sm:py-4'>
							<div className='flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500'>
								<Star size={19} />
							</div>

							<div>
								<p className='text-xs font-bold text-white'>
									Creative Excellence
								</p>
								<p className='mt-1 text-[10px] text-[#999087]'>
									Every detail matters
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* INTRO STRIP */}
			<section className='border-b border-white/[0.06] bg-[#0d0d0d] px-5 py-8 sm:px-8'>
				<div className='mx-auto flex max-w-[1280px] flex-col justify-between gap-5 sm:flex-row sm:items-center'>
					<p className='max-w-[580px] font-serif text-xl leading-relaxed text-[#e8e0d6] sm:text-2xl'>
						Making your brand
						<span className='italic text-orange-500'> stand out </span>
						through creative printing and advertising.
					</p>

					<div className='flex items-center gap-3 text-xs text-[#a39a90]'>
						<span className='h-2 w-2 rounded-full bg-orange-500' />
						Kurud, Chhattisgarh
					</div>
				</div>
			</section>

			{/* SERVICES */}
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
									WHAT WE DO
								</span>
							</div>

							<h2 className='max-w-[650px] font-serif text-4xl leading-tight text-[#f5f0e9] sm:text-5xl md:text-6xl'>
								Three Ways to Make
								<br />
								Your Brand{' '}
								<span className='italic text-orange-500'>Stand Out.</span>
							</h2>
						</div>

						<p className='max-w-[420px] text-sm leading-8 text-[#a49a90] md:ml-auto'>
							Discover our printing, designing and advertising solutions created
							to help businesses communicate, promote and grow.
						</p>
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

			{/* THREE-STEP GRID */}
			<section className='px-5 py-16 sm:px-8 sm:py-20'>
				<div className='mx-auto max-w-[1280px]'>
					<div className='mb-10 max-w-[650px]'>
						<p className='mb-4 text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
							FROM IDEA TO IMPACT
						</p>

						<h2 className='font-serif text-3xl leading-tight text-[#f5f0e9] sm:text-4xl'>
							Good ideas deserve
							<span className='italic text-orange-500'> great execution.</span>
						</h2>
					</div>

					<div className='grid gap-4 md:grid-cols-3'>
						{processSteps.map((step) => {
							const Icon = step.icon;

							return (
								<div
									key={step.number}
									className='group rounded-2xl border border-white/[0.08] bg-[#11100e] p-7 transition duration-300 hover:-translate-y-1 hover:border-orange-500/40 sm:p-9'
								>
									<div className='mb-9 flex items-center justify-between'>
										<span className='font-serif text-4xl text-orange-500/80'>
											{step.number}
										</span>

										<div className='flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/[0.08] text-orange-500 transition group-hover:bg-orange-500 group-hover:text-white'>
											<Icon size={20} />
										</div>
									</div>

									<h3 className='font-serif text-2xl text-white'>
										{step.title}
									</h3>

									<p className='mt-3 text-xs leading-7 text-[#a49a90]'>
										{step.description}
									</p>
								</div>
							);
						})}
					</div>
				</div>
			</section>

			{/* LATEST DESIGNS */}
			<section
				id='latest-designs'
				className='border-y border-white/[0.06] bg-[#0d0d0d] px-5 py-20 sm:px-8 sm:py-24'
			>
				<div className='mx-auto max-w-[1280px]'>
					<div className='mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end'>
						<div>
							<p className='mb-4 text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
								OUR CREATIVE SHOWCASE
							</p>

							<h2 className='font-serif text-4xl text-[#f5f0e9] sm:text-5xl'>
								Latest <span className='italic text-orange-500'>Designs.</span>
							</h2>

							<p className='mt-4 max-w-[480px] text-sm leading-7 text-[#a49a90]'>
								A glimpse of our creative world. Explore our work and discover
								ideas for your next project.
							</p>
						</div>

						<Link
							to='/work'
							className='inline-flex min-h-[48px] items-center justify-center gap-3 self-start rounded-full border border-orange-500/40 px-6 py-3 text-xs font-bold text-orange-400 transition hover:bg-orange-600 hover:text-white sm:self-auto'
						>
							Explore All Work
							<ArrowUpRight size={16} />
						</Link>
					</div>

					<div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
						{latestDesigns.map((design, index) => (
							<Link
								to='/work'
								key={design.id}
								className='group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#15120f]'
							>
								<div className='relative h-[280px] overflow-hidden sm:h-[330px]'>
									<img
										src={design.image}
										alt={design.title}
										loading='lazy'
										className='h-full w-full object-cover transition duration-700 group-hover:scale-110'
									/>

									<div className='absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-90' />

									<span className='absolute left-5 top-5 rounded-full border border-white/20 bg-black/40 px-3 py-2 text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur'>
										{design.category}
									</span>

									<div className='absolute bottom-0 left-0 right-0 flex items-end justify-between p-6'>
										<div>
											<p className='mb-2 text-[10px] text-orange-400'>
												PROJECT 0{index + 1}
											</p>

											<h3 className='font-serif text-2xl text-white'>
												{design.title}
											</h3>
										</div>

										<div className='flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition group-hover:border-orange-500 group-hover:bg-orange-600'>
											<ArrowUpRight size={18} />
										</div>
									</div>
								</div>
							</Link>
						))}
					</div>

					<p className='mt-5 text-[10px] leading-6 text-[#756b60]'>
						These are illustrative preview images. Replace them with photographs
						of your actual completed projects.
					</p>

					<div className='mt-9 text-center'>
						<Link
							to='/work'
							className='inline-flex items-center gap-2 text-xs font-bold text-orange-500 transition hover:gap-4'
						>
							View Complete Portfolio
							<ArrowRight size={16} />
						</Link>
					</div>
				</div>
			</section>
			{/* Testimonials */}
			{/* Testimonials Marquee */}
			<section className='group overflow-hidden bg-[#0b0b0b] py-24'>
				<style>
					{`
      @keyframes testimonialMarquee {
        from {
          transform: translateX(0);
        }
        to {
          transform: translateX(-50%);
        }
      }

      .testimonial-marquee-track {
        display: flex;
        width: max-content;
        animation: testimonialMarquee 45s linear infinite;
      }

      .group:hover .testimonial-marquee-track {
        animation-play-state: paused;
      }

      @media (prefers-reduced-motion: reduce) {
        .testimonial-marquee-track {
          animation: none;
        }
      }
    `}
				</style>

				<div className='mx-auto mb-12 max-w-7xl px-5 sm:px-8'>
					<span className='text-xs font-bold uppercase tracking-[0.25em] text-orange-500'>
						Client Testimonials
					</span>

					<h2 className='mt-4 text-4xl font-semibold text-white sm:text-5xl'>
						Words from our{' '}
						<span className='font-serif italic text-orange-500'>clients.</span>
					</h2>

					<p className='mt-4 text-sm text-white/50' lang='hi'>
						हमारे ग्राहकों का भरोसा और प्यार ही हमारी सबसे बड़ी पहचान है।
					</p>
				</div>

				<div className='relative'>
					{/* Left fade */}
					<div className='pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0b0b0b] to-transparent sm:w-32' />

					{/* Right fade */}
					<div className='pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0b0b0b] to-transparent sm:w-32' />

					<div className='testimonial-marquee-track'>
						{[0, 1].map((groupIndex) => (
							<div
								key={groupIndex}
								className='flex shrink-0 gap-5 pr-5'
								aria-hidden={groupIndex === 1}
							>
								{REVIEWS.map((review, index) => (
									<article
										key={`${groupIndex}-${index}`}
										className='flex w-[300px] shrink-0 flex-col justify-between rounded-2xl border border-white/10 bg-[#141414] p-6 transition-colors hover:border-orange-500/40 sm:w-[360px]'
									>
										<div>
											<div className='mb-5 flex items-center justify-between'>
												<div className='flex gap-1 text-orange-500'>
													{[1, 2, 3, 4, 5].map((star) => (
														<Star
															key={star}
															size={15}
															fill={
																star <= review.rating ? 'currentColor' : 'none'
															}
															className={
																star <= review.rating
																	? 'text-orange-500'
																	: 'text-white/20'
															}
														/>
													))}
												</div>

												<Quote size={24} className='text-orange-500/40' />
											</div>

											<p
												lang='hi'
												className='min-h-[90px] text-sm leading-7 text-white/75'
											>
												"{review.text}"
											</p>
										</div>

										<div className='mt-7 flex items-center gap-3 border-t border-white/10 pt-5'>
											<div className='flex h-11 w-11 items-center justify-center rounded-full bg-orange-500/10 font-bold text-orange-500'>
												{review.name.charAt(0)}
											</div>

											<div>
												<h3 className='text-sm font-semibold text-white'>
													{review.name}
												</h3>
												<p className='mt-1 text-xs text-white/40'>Customer</p>
											</div>
										</div>
									</article>
								))}
							</div>
						))}
					</div>
				</div>
			</section>
			{/* LOCATION */}
			<section
				id='location'
				className='border-t border-white/[0.06] bg-[#0d0d0d] px-5 py-20 sm:px-8 sm:py-24'
			>
				<div className='mx-auto max-w-[1280px]'>
					<div className='mb-10'>
						<p className='mb-4 text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
							COME VISIT US
						</p>

						<h2 className='font-serif text-4xl text-[#f5f0e9] sm:text-5xl'>
							Find Us <span className='italic text-orange-500'>Here.</span>
						</h2>

						<p className='mt-4 max-w-[480px] text-sm leading-7 text-[#a49a90]'>
							Have a project in mind? Visit our location and let's discuss how
							we can bring your ideas to life.
						</p>
					</div>

					<div className='grid overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11100e] lg:grid-cols-[0.75fr_1.25fr]'>
						{/* Address Information */}
						<div className='flex flex-col justify-center p-7 sm:p-10 lg:p-12'>
							<div className='mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10 text-orange-500'>
								<MapPin size={25} />
							</div>

							<p className='text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
								OUR LOCATION
							</p>

							<h3 className='mt-4 font-serif text-3xl text-white'>
								Yuvraj Advertising
								<br />& Flex Printing
							</h3>

							<p className='mt-5 text-sm leading-8 text-[#aaa197]'>
								Kurud,
								<br />
								Chhattisgarh, India.
							</p>

							<div className='mt-7 flex items-center gap-3 border-t border-white/[0.08] pt-6'>
								<div className='flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] text-orange-500'>
									<MessageCircle size={18} />
								</div>

								<div>
									<p className='text-[10px] text-[#82796e]'>CALL / WHATSAPP</p>
									<p className='mt-1 text-sm font-semibold text-white'>
										+91 88716 15700
									</p>
								</div>
							</div>

							<a
								href={mapsUrl}
								target='_blank'
								rel='noopener noreferrer'
								className='mt-8 inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full bg-orange-600 px-6 py-3 text-xs font-bold text-white transition hover:bg-orange-500'
							>
								Get Directions
								<Navigation size={16} />
							</a>
						</div>

						{/* Embedded Map */}
						<div className='relative min-h-[320px] bg-[#191612] lg:min-h-[470px]'>
							<iframe
								title='Yuvraj Advertising and Flex Printing location map'
								src='https://www.google.com/maps?q=20.8316899,81.7160876&output=embed'
								width='100%'
								height='100%'
								style={{
									border: 0,
									position: 'absolute',
									inset: 0,
								}}
								loading='lazy'
								referrerPolicy='no-referrer-when-downgrade'
								allowFullScreen
							/>
						</div>
					</div>
				</div>
			</section>
		</main>
	);
}
