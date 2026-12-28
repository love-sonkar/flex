import React, { useState } from 'react';
import {
	Menu,
	X,
	ArrowUpRight,
	ArrowRight,
	Phone,
	MessageCircle,
	MapPin,
	Clock3,
	Printer,
	Palette,
	Layers,
	Image as ImageIcon,
	CheckCircle2,
	Instagram,
} from 'lucide-react';
import Wrapper from '../components/Wrapper';

const WHATSAPP_NUMBER = '918871615700';

const services = [
	{
		number: '01',
		title: 'Flex Printing',
		description:
			'High-quality flex printing for shop branding, outdoor advertising, promotions and events.',
		icon: Printer,
	},
	{
		number: '02',
		title: 'Banner & Posters',
		description:
			'Eye-catching banners and posters designed to make your message impossible to miss.',
		icon: ImageIcon,
	},
	{
		number: '03',
		title: 'Creative Designing',
		description:
			'Creative layouts and visual designs that give your business a recognizable identity.',
		icon: Palette,
	},
	{
		number: '04',
		title: 'Custom Advertising',
		description:
			'Customized advertising and printing solutions for businesses, celebrations and occasions.',
		icon: Layers,
	},
];

const portfolio = [
	{
		title: 'Outdoor Advertising',
		category: 'Flex & Banner Printing',
		image:
			'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=900&q=85',
		className: 'md:col-span-2',
	},
	{
		title: 'Creative Visuals',
		category: 'Design & Branding',
		image:
			'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=700&q=85',
		className: '',
	},
	{
		title: 'Print Production',
		category: 'Professional Printing',
		image:
			'https://images.unsplash.com/photo-1504274066651-8d31a536b11a?w=700&q=85',
		className: '',
	},
	{
		title: 'Brand Experiences',
		category: 'Advertising & Promotion',
		image:
			'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&q=85',
		className: 'md:col-span-2',
	},
];

const navigation = [
	{ label: 'Home', href: '/' },
	{ label: 'Services', href: '#services' },
	{ label: 'Our Work', href: '#work' },
	{ label: 'About', href: '#about' },
	{ label: 'Contact', href: '#contact' },
];

function BrandLogo() {
	return (
		<a href='#home' className='flex items-center gap-3 shrink-0'>
			<div className='relative flex h-12 w-12 items-center justify-center rounded-xl border border-orange-500/40 bg-white text-black shadow-[0_0_25px_rgba(249,115,22,0.12)]'>
				<div className='text-center leading-none'>
					<span className='block font-serif text-3xl font-black'>Y</span>
					<span className='block text-[7px] font-black tracking-[1px]'>
						ADVERTISING
					</span>
				</div>
			</div>

			<div>
				<p className='font-serif text-lg tracking-[1.5px] text-white'>YUVRAJ</p>
				<p className='text-[9px] font-semibold tracking-[2.5px] text-orange-500'>
					ADVERTISING & FLEX
				</p>
			</div>
		</a>
	);
}

function SectionLabel({ children }) {
	return (
		<div className='mb-4 flex items-center gap-2'>
			<span className='h-[1px] w-5 bg-orange-500' />
			<span className='text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
				{children}
			</span>
		</div>
	);
}

function WhatsAppButton({ children = "Let's Talk", className = '' }) {
	const message = encodeURIComponent(
		'Hello Yuvraj Advertising & Flex Printing, I would like to enquire about your services.',
	);

	return (
		<a
			href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
			target='_blank'
			rel='noreferrer'
			className={`inline-flex items-center justify-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-[0_8px_30px_rgba(234,88,12,0.25)] ${className}`}
		>
			<MessageCircle size={15} />
			{children}
			<ArrowUpRight size={15} />
		</a>
	);
}

export default function AboutUsPage() {
	const [menuOpen, setMenuOpen] = useState(false);

	return (
		<main
			id='home'
			className='min-h-screen overflow-hidden bg-[#090806] font-sans text-[#e9dfd2] selection:bg-orange-500 selection:text-white  '
		>
			<section id='about' className='relative z-10 px-5 pb-20 pt-16 md:pt-24'>
				<div className='mx-auto'>
					<SectionLabel>WHO WE ARE</SectionLabel>

					<h1 className='max-w-[750px] font-serif text-4xl leading-[1.12] tracking-tight text-[#f5eee5] sm:text-5xl md:text-[58px]'>
						Bringing Your <span className='italic text-orange-500'>Ideas</span>{' '}
						to Life Through Print.
					</h1>

					<div className='mt-8 max-w-[690px] space-y-5 text-[13px] leading-[2] text-[#b8aa9a] md:text-sm'>
						<p>
							Welcome to{' '}
							<strong className='text-[#eee3d6]'>
								Yuvraj Advertising & Flex Printing
							</strong>{' '}
							— your destination for creative advertising and quality printing
							solutions in Kurud, Chhattisgarh.
						</p>

						<p>
							We believe every business, event and idea deserves to stand out.
							From attractive flex banners to customized advertising materials,
							our goal is to help bring your vision to life through impactful
							visuals.
						</p>

						<p>
							Whether you are promoting your business, preparing for a special
							occasion or looking for creative printing solutions, we aim to
							deliver work that gets noticed.
						</p>

						<p>
							For us, advertising is more than putting a design on a surface. It
							is about making your message visible, memorable and meaningful.
						</p>
					</div>

					<div className='mt-9 flex flex-wrap gap-3'>
						<WhatsAppButton>Discuss your project</WhatsAppButton>
						<a
							href='#services'
							className='inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-xs font-semibold text-[#d6c9ba] transition hover:border-orange-500/50 hover:text-orange-500'
						>
							Explore services <ArrowRight size={14} />
						</a>
					</div>
				</div>
			</section>

			{/* Services */}
			<section id='services' className='relative z-10 px-5 py-20'>
				<div className='mx-auto '>
					<SectionLabel>WHAT WE DO</SectionLabel>

					<div className='mb-9 flex flex-wrap items-end justify-between gap-4'>
						<h2 className='font-serif text-3xl text-[#f5eee5] md:text-4xl'>
							Creative Work.{' '}
							<span className='italic text-orange-500'>Real Impact.</span>
						</h2>
						<span className='text-xs text-[#887c70]'>
							Our expertise / 01—04
						</span>
					</div>

					<div className='grid gap-3 sm:grid-cols-2'>
						{services.map((service) => {
							const Icon = service.icon;

							return (
								<article
									key={service.number}
									className='group rounded-2xl border border-[#33251a] bg-[#120f0b] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:bg-[#19120d]'
								>
									<div className='mb-8 flex items-center justify-between'>
										<span className='font-serif text-sm text-orange-500'>
											/ {service.number}
										</span>
										<div className='rounded-xl border border-orange-500/20 bg-orange-500/[0.08] p-3 text-orange-500 transition group-hover:bg-orange-500 group-hover:text-white'>
											<Icon size={19} />
										</div>
									</div>

									<h3 className='mb-3 font-serif text-xl text-[#f2e9de]'>
										{service.title}
									</h3>

									<p className='text-xs leading-7 text-[#a99b8b]'>
										{service.description}
									</p>

									<div className='mt-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-orange-500 opacity-0 transition group-hover:opacity-100'>
										Enquire now <ArrowUpRight size={13} />
									</div>
								</article>
							);
						})}
					</div>
				</div>
			</section>
			{/* Why choose us */}
			<section className='relative z-10 px-5 py-20'>
				<div className='mx-auto rounded-3xl border border-[#38271b] bg-[#120e0a] p-7 md:p-12'>
					<SectionLabel>OUR APPROACH</SectionLabel>

					<h2 className='max-w-[570px] font-serif text-3xl leading-tight text-[#f5eee5] md:text-4xl'>
						Good Design Deserves{' '}
						<span className='italic text-orange-500'>Great Execution.</span>
					</h2>

					<p className='mt-5 max-w-[580px] text-xs leading-7 text-[#aa9c8c] md:text-sm'>
						Every project starts with understanding what you need. We focus on
						creative presentation, suitable printing solutions and making the
						process straightforward from enquiry to delivery.
					</p>

					<div className='mt-9 grid gap-5 sm:grid-cols-2'>
						{[
							'Creative advertising solutions',
							'Attention to visual presentation',
							'Customized printing requirements',
							'Customer-focused communication',
						].map((item) => (
							<div key={item} className='flex items-center gap-3'>
								<CheckCircle2 className='shrink-0 text-orange-500' size={17} />
								<span className='text-xs text-[#d4c7b8]'>{item}</span>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Location and contact */}
			<section id='contact' className='relative z-10 px-5 pb-24 pt-12'>
				<div className='mx-auto '>
					<SectionLabel>COME SAY HELLO</SectionLabel>

					<div className='grid gap-10 md:grid-cols-[1.2fr_0.8fr]'>
						<div>
							<h2 className='font-serif text-4xl leading-tight text-[#f5eee5] md:text-5xl'>
								Have an idea?
								<br />
								<span className='italic text-orange-500'>Let's print it.</span>
							</h2>

							<p className='mt-5 max-w-[390px] text-xs leading-7 text-[#aa9c8c]'>
								Need flex printing, advertising designs or customized printing
								solutions? Get in touch and tell us what you have in mind.
							</p>

							<WhatsAppButton className='mt-7'>Chat on WhatsApp</WhatsAppButton>
						</div>

						<div className='space-y-6 rounded-2xl border border-[#34251a] bg-[#120f0b] p-6'>
							<div className='flex gap-4'>
								<MapPin className='shrink-0 text-orange-500' size={19} />
								<div>
									<p className='mb-1 text-[10px] font-bold uppercase tracking-widest text-[#76695d]'>
										Location
									</p>
									<p className='text-xs leading-6 text-[#ded1c1]'>
										Kurud, Chhattisgarh, India
									</p>
								</div>
							</div>

							<div className='h-px bg-white/[0.06]' />

							<div className='flex gap-4'>
								<Phone className='shrink-0 text-orange-500' size={19} />
								<div>
									<p className='mb-1 text-[10px] font-bold uppercase tracking-widest text-[#76695d]'>
										Phone / WhatsApp
									</p>
									<a
										href='tel:+918871615700'
										className='text-xs text-[#ded1c1] transition hover:text-orange-500'
									>
										+91 88716 15700
									</a>
								</div>
							</div>

							<div className='h-px bg-white/[0.06]' />

							<div className='flex gap-4'>
								<Clock3 className='shrink-0 text-orange-500' size={19} />
								<div>
									<p className='mb-1 text-[10px] font-bold uppercase tracking-widest text-[#76695d]'>
										Enquiries
									</p>
									<p className='text-xs leading-6 text-[#ded1c1]'>
										Contact us for availability and project details.
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</main>
	);
}
