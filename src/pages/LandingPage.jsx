import { useState } from 'react';
import {
	ArrowDown,
	ArrowRight,
	ArrowUpRight,
	Check,
	Image as ImageIcon,
	MessageCircle,
	Palette,
	Printer,
	Sparkles,
	Star,
} from 'lucide-react';

import Placeholder from '../components/Placeholder';
import { MSG } from '../data/business';
import { SERVICES } from '../data/services';
import { serviceMessage, waLinkProps, waUrl } from '../utils/whatsapp';

const highlights = [
	'Creative Design',
	'Quality Printing',
	'Business Advertising',
];

const serviceIcons = [Printer, Palette, ImageIcon];

export default function LandingPage() {
	const [activeService, setActiveService] = useState(0);

	return (
		<main className='overflow-hidden bg-[#090909] text-white'>
			{/* HERO SECTION */}
			<section
				id='home'
				className='relative isolate min-h-[680px] overflow-hidden border-b border-white/[0.06] lg:min-h-[760px]'
			>
				{/* Background */}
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
					{/* Hero Content */}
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

						{/* CTA */}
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

						{/* Highlights */}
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

					{/* Hero Visual */}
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

						{/* Floating Badge */}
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

				{/* Bottom Label */}
				<div className='absolute bottom-5 right-6 hidden items-center gap-3 text-[9px] font-semibold uppercase tracking-[3px] text-[#736b62] lg:flex'>
					SCROLL TO EXPLORE
					<ArrowDown size={13} />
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

			{/* SERVICES SECTION */}
			<section
				id='services'
				className='relative px-5 py-20 sm:px-8 sm:py-24 lg:py-28'
			>
				<div className='pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-orange-600/[0.05] blur-[120px]' />

				<div className='relative mx-auto max-w-[1280px]'>
					{/* Section Heading */}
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

					{/* Service Cards */}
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
									{/* Card Image */}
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

									{/* Card Content */}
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

			{/* FINAL CTA */}
			<section className='px-5 pb-20 sm:px-8 sm:pb-28'>
				<div className='relative mx-auto max-w-[1280px] overflow-hidden rounded-[28px] border border-orange-500/20 bg-[#17110c] px-6 py-14 text-center sm:px-12 sm:py-20'>
					<div className='pointer-events-none absolute -left-20 -top-32 h-80 w-80 rounded-full bg-orange-600/10 blur-[100px]' />
					<div className='pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-orange-600/10 blur-[100px]' />

					<div className='relative mx-auto max-w-[700px]'>
						<div className='mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10 text-orange-500'>
							<Sparkles size={22} />
						</div>

						<p className='mb-4 text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
							LET'S CREATE SOMETHING GREAT
						</p>

						<h2 className='font-serif text-4xl leading-tight text-[#f5f0e9] sm:text-5xl md:text-6xl'>
							Have an Idea?
							<br />
							<span className='italic text-orange-500'>Let's Print It.</span>
						</h2>

						<p className='mx-auto mt-5 max-w-[480px] text-sm leading-8 text-[#a49a90]'>
							Tell us what you have in mind. We'll help bring your advertising
							and printing ideas to life.
						</p>

						<a
							href={waUrl(MSG.hero)}
							{...waLinkProps}
							className='mt-8 inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-orange-600 px-8 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-orange-500'
						>
							Start a Conversation
							<ArrowRight size={17} />
						</a>
					</div>
				</div>
			</section>
		</main>
	);
}
