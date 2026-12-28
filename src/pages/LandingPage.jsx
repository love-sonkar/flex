import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
	ArrowRight,
	ArrowUpRight,
	Image as ImageIcon,
	MapPin,
	MessageCircle,
	Palette,
	Printer,
	Sparkles,
	Star,
	Navigation,
	Quote,
	CheckCircle2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MSG } from '../data/business';
import { waLinkProps, waUrl } from '../utils/whatsapp';
import { REVIEWS } from '../data/reviews';
import { DESIGN } from '../data/designs';
import LandingPandalBanner from '../components/LandingPandalBanner';
import WorkShowcase from '../components/WorkShowcase';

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

const mapsUrl =
	'https://www.google.com/maps/place/Yuvraj+advertising+and+Flex+Printing/@20.8316899,81.7135127,17z/data=!3m1!4b1!4m6!3m5!1s0x3a2f335a31817e21:0xbbdd7045b54cd98d!8m2!3d20.8316899!4d81.7160876!16s%2Fg%2F11y3141sm4';

const highlights = [
	'HD Printing',
	'Creative Designing',
	'Professional Quality',
];

export default function LandingPage() {
	const headlines = ['को नई पहचान।', 'को नया लुक।', 'को खास अंदाज़।'];

	const [activeHeadline, setActiveHeadline] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setActiveHeadline((prev) => (prev + 1) % headlines.length);
		}, 3000);

		return () => clearInterval(interval);
	}, []);

	return (
		<main className='overflow-hidden bg-[#090909] text-white'>
			{/* HERO */}
			<section
				id='home'
				className='relative isolate min-h-[680px] mt-8 overflow-hidden border-b border-white/[0.06] lg:min-h-[760px]'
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

				<div className='mx-auto grid min-h-[680px] max-w-[1280px] items-center gap-12 px-5 py-20 sm:px-8 lg:min-h-[760px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8 lg:px-12'>
					<div className='relative z-10 w=[700px]'>
						{/* Decorative glow */}
						<div className='pointer-events-none absolute -left-24 -top-28 -z-10 h-72 w-72 rounded-full bg-orange-600/10 blur-[100px]' />

						{/* Brand badge */}
						<div className='mb-8 inline-flex items-center gap-3 rounded-full border border-orange-500/25 bg-orange-500/[0.08] px-5 py-2.5 shadow-[0_0_30px_rgba(249,115,22,0.06)]'>
							<span className='relative flex h-2.5 w-2.5'>
								<span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-500 opacity-60' />
								<span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-orange-500' />
							</span>

							<span className='text-[10px] font-bold uppercase tracking-[2.5px] text-orange-400 sm:text-xs'>
								Yuvraj Advertising & Flex Printing
							</span>

							<Sparkles size={14} className='text-orange-400' />
						</div>

						{/* Eyebrow */}
						<div className='mb-5 flex items-center gap-3'>
							<span className='h-px w-8 bg-orange-500' />
							<p className='text-[10px] font-bold uppercase tracking-[3px] text-[#b7a99a] sm:text-xs'>
								HD Printing · Creative Designing · Professional Quality
							</p>
						</div>

						{/* Main heading */}
						<h1 className='max-w-full font-serif text-[clamp(30px,7vw,43px)] font-extrabold leading-[1.3] tracking-tight text-[#f5f0e9] sm:text-6xl md:text-7xl xl:text-[82px]'>
							आपके हर विचार
							<br />
							<span className='relative inline-block max-w-full font-extrabold not-italic text-orange-500'>
								<AnimatePresence mode='wait' initial={false}>
									<motion.span
										key={activeHeadline}
										initial={{ opacity: 0, y: 25, filter: 'blur(6px)' }}
										animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
										exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
										transition={{
											duration: 0.55,
											ease: [0.22, 1, 0.36, 1],
										}}
										className='block break-words'
									>
										{headlines[activeHeadline]}
									</motion.span>
								</AnimatePresence>

								<span className='absolute -bottom-1 left-0 h-[3px] w-2/3 rounded-full bg-gradient-to-r from-orange-500 to-transparent sm:-bottom-2' />
							</span>
						</h1>

						{/* Description */}
						<p className='mt-9 max-w-[620px] text-sm leading-8 text-[#aaa39a] sm:text-base sm:leading-9'>
							आपके हर विचार को देते हैं शानदार डिजाइन और बेहतरीन प्रिंटिंग का
							रूप! कुरूद में Flex Printing, Banner, Poster और Advertising के लिए
							आपका भरोसेमंद प्रिंटिंग पार्टनर।
						</p>

						<p className='mt-3 max-w-[590px] border-l-2 border-orange-500/60 pl-4 text-sm leading-7 text-[#e2d6c9] sm:text-base'>
							अपने बिजनेस, दुकान, संस्था और खास आयोजनों को दीजिए एक आकर्षक
							पहचान।
						</p>

						{/* CTA buttons */}
						<div className='mt-10 flex flex-col gap-4 sm:flex-row'>
							<a
								href={waUrl(MSG.hero)}
								{...waLinkProps}
								className='group inline-flex items-center justify-center gap-3 rounded-full bg-orange-500 px-8 py-4 text-sm font-bold text-white shadow-[0_8px_30px_rgba(249,115,22,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-[0_12px_40px_rgba(249,115,22,0.3)]'
							>
								Contact Us
								<ArrowUpRight
									size={18}
									className='transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1'
								/>
							</a>

							<a
								href='#services'
								className='group inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/[0.03] px-8 py-4 text-sm font-semibold text-[#f5f0e9] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:bg-orange-500/10'
							>
								Explore Services
								<ArrowUpRight
									size={18}
									className='text-orange-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1'
								/>
							</a>
						</div>

						{/* Highlights */}
						<div className='mt-12 flex flex-wrap gap-3 border-t border-white/[0.09] pt-7'>
							{highlights.map((item) => (
								<div
									key={item}
									className='inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.035] px-4 py-2.5 text-[11px] font-medium tracking-wide text-[#c8beb3] transition-all duration-300 hover:border-orange-500/30 hover:bg-orange-500/[0.07] hover:text-orange-300'
								>
									<CheckCircle2 size={14} className='text-orange-500' />
									{item}
								</div>
							))}
						</div>
					</div>
					{/* HERO BRAND VISUAL */}

					<div className='relative z-10 flex w-full items-center justify-center lg:sticky lg:top-24 self-start'>
						<img
							src='/logo/biglogo.jpeg'
							alt='Yuvraj Advertising and Flex Printing logo'
							className='h-auto w-full max-w-[420px] rounded-xl object-contain lg:max-w-[500px]'
						/>
					</div>
				</div>
			</section>

			{/* INTRO STRIP */}
			<section className='border-b border-white/[0.06] bg-[#0d0d0d] px-5 py-8 sm:px-8'>
				<div className='mx-auto flex max-w-[1280px] flex-col justify-between gap-5 sm:flex-row sm:items-center'>
					<p className='max-w-[580px] font-serif text-xl leading-relaxed text-[#e8e0d6] sm:text-2xl'>
						Aapke brand ko banayein
						<span className='italic text-orange-500'> sabse alag </span>
						with creative printing aur advertising.
					</p>

					<div className='flex items-center gap-3 text-xs text-[#a39a90]'>
						<span className='h-2 w-2 rounded-full bg-orange-500' />
						Kurud, Chhattisgarh
					</div>
				</div>
			</section>
			<WorkShowcase />
			<LandingPandalBanner />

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
						{DESIGN.map((design, index) => (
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
