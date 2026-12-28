import React from 'react';
import {
	ArrowRight,
	ArrowUpRight,
	MessageCircle,
	Printer,
	Image as ImageIcon,
	Palette,
	Store,
	PartyPopper,
	Layers,
	Megaphone,
	Sparkles,
	CheckCircle2,
	PenTool,
	Signpost,
	FileImage,
} from 'lucide-react';

const WHATSAPP_NUMBER = '918871615700';

const services = [
	{
		id: '01',
		title: 'Flex Printing',
		subtitle: 'MAKE YOUR BRAND VISIBLE',
		description:
			'Professional flex printing solutions for businesses, shops, outdoor promotions and personal requirements. Make your message stand out with attractive large-format prints.',
		icon: Printer,
		image:
			'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1000&q=85',
		features: [
			'Outdoor flex banners',
			'Business promotional flex',
			'Large-format printing',
			'Customized print sizes',
		],
	},
	{
		id: '02',
		title: 'Banner & Poster Printing',
		subtitle: 'MESSAGES THAT GET NOTICED',
		description:
			'Promote your business, offers, events and announcements through attractive banners and posters designed to communicate clearly.',
		icon: ImageIcon,
		image:
			'https://images.unsplash.com/photo-1504274066651-8d31a536b11a?w=1000&q=85',
		features: [
			'Promotional banners',
			'Advertising posters',
			'Event banners',
			'Custom poster designs',
		],
	},
	{
		id: '03',
		title: 'Shop Branding & Signboards',
		subtitle: 'GIVE YOUR BUSINESS AN IDENTITY',
		description:
			'Create a strong first impression for your business with visually appealing shop branding, signboards and display designs.',
		icon: Store,
		image:
			'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000&q=85',
		features: [
			'Shop branding designs',
			'Business signboards',
			'Promotional displays',
			'Custom business graphics',
		],
	},
	{
		id: '04',
		title: 'Wedding & Event Printing',
		subtitle: 'MAKE EVERY OCCASION SPECIAL',
		description:
			'Add a creative touch to your celebrations and special occasions with customized printing and event advertising materials.',
		icon: PartyPopper,
		image:
			'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1000&q=85',
		features: [
			'Wedding backdrop printing',
			'Birthday event banners',
			'Celebration displays',
			'Customized event graphics',
		],
	},
	{
		id: '05',
		title: 'Graphic Designing',
		subtitle: 'CREATIVITY BEHIND EVERY DESIGN',
		description:
			'Transform your ideas into visually engaging designs for advertising, promotional campaigns and business communication.',
		icon: Palette,
		image:
			'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1000&q=85',
		features: [
			'Advertising creatives',
			'Promotional graphics',
			'Custom layouts',
			'Print-ready designs',
		],
	},
	{
		id: '06',
		title: 'Custom Advertising',
		subtitle: 'SOLUTIONS BUILT AROUND YOUR IDEAS',
		description:
			'Have a unique advertising requirement? Discuss your idea with us and explore customized printing and visual advertising solutions.',
		icon: Megaphone,
		image:
			'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1000&q=85',
		features: [
			'Customized advertising',
			'Business promotions',
			'Creative print solutions',
			'Special project requirements',
		],
	},
];

const process = [
	{
		number: '01',
		title: 'Share Your Idea',
		description: 'Tell us what you want to print, promote or create.',
		icon: MessageCircle,
	},
	{
		number: '02',
		title: 'Discuss & Design',
		description: 'We discuss your requirements and suitable design options.',
		icon: PenTool,
	},
	{
		number: '03',
		title: 'Print & Create',
		description:
			'Your project moves forward with the agreed printing requirements.',
		icon: Printer,
	},
	{
		number: '04',
		title: 'Make an Impression',
		description:
			'Get your advertising materials ready for your intended purpose.',
		icon: Sparkles,
	},
];

function ServiceEnquiry({ service }) {
	const message = encodeURIComponent(
		`Hello Yuvraj Advertising & Flex Printing!\n\nI am interested in your ${service} service.\n\nPlease share more details and pricing.`,
	);

	return (
		<a
			href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
			target='_blank'
			rel='noreferrer'
			className='group inline-flex items-center gap-2 text-xs font-bold text-orange-500 transition hover:text-orange-400'
		>
			Enquire about this service
			<ArrowUpRight
				size={15}
				className='transition-transform group-hover:translate-x-1 group-hover:-translate-y-1'
			/>
		</a>
	);
}

export default function ServicesPage() {
	const openWhatsApp = () => {
		const message = encodeURIComponent(
			'Hello Yuvraj Advertising & Flex Printing! I would like to know more about your printing and advertising services.',
		);

		window.open(
			`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
			'_blank',
			'noopener,noreferrer',
		);
	};

	return (
		<main className='min-h-screen overflow-hidden bg-[#090806] text-[#e9dfd2] selection:bg-orange-500 selection:text-white'>
			{/* Background */}
			<div className='pointer-events-none fixed inset-0 overflow-hidden'>
				<div className='absolute -left-48 top-40 h-96 w-96 rounded-full bg-orange-600/[0.04] blur-[120px]' />
				<div className='absolute -right-48 top-[900px] h-96 w-96 rounded-full bg-orange-600/[0.04] blur-[120px]' />
			</div>

			{/* Hero */}
			<section className='relative z-10 px-5 pb-16 pt-20 md:pb-24 md:pt-28'>
				<div className='mx-auto max-w-[1100px]'>
					<div className='mb-5 flex items-center gap-2'>
						<span className='h-px w-6 bg-orange-500' />
						<span className='text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
							WHAT WE OFFER
						</span>
					</div>

					<div className='grid gap-10 md:grid-cols-[1.3fr_0.7fr] md:items-end'>
						<div>
							<h1 className='max-w-[780px] font-serif text-5xl leading-[1.08] tracking-tight text-[#f5eee5] sm:text-6xl md:text-[76px]'>
								Creative Services.
								<br />
								<span className='italic text-orange-500'>
									Lasting Impressions.
								</span>
							</h1>

							<p className='mt-7 max-w-[540px] text-sm leading-8 text-[#b8aa9a]'>
								From eye-catching flex printing to creative advertising
								solutions, we help turn your ideas into visuals that get
								noticed. Explore what we can create for you.
							</p>

							<button
								onClick={openWhatsApp}
								className='mt-8 inline-flex items-center gap-3 rounded-full bg-orange-600 px-7 py-4 text-xs font-bold text-white transition hover:-translate-y-1 hover:bg-orange-500'
							>
								Discuss Your Requirement
								<ArrowUpRight size={16} />
							</button>
						</div>

						<div className='relative overflow-hidden rounded-3xl border border-orange-500/20 bg-[#15100b] p-7 md:p-9'>
							<div className='absolute -right-10 -top-10 h-40 w-40 rounded-full border border-orange-500/10' />
							<div className='relative'>
								<Layers className='mb-8 text-orange-500' size={30} />
								<p className='font-serif text-3xl leading-relaxed text-[#f5eee5]'>
									One Place.
									<br />
									Multiple Solutions.
									<br />
									<span className='italic text-orange-500'>
										Endless Possibilities.
									</span>
								</p>
								<p className='mt-5 text-[10px] uppercase tracking-[2px] text-[#817466]'>
									YUVRAJ ADVERTISING & FLEX PRINTING
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Service introduction */}
			<section className='relative z-10 border-y border-[#302218] bg-[#100d09] px-5 py-12'>
				<div className='mx-auto grid max-w-[1100px] gap-6 md:grid-cols-3'>
					{[
						{
							icon: Printer,
							title: 'Printing Solutions',
							description: 'From flex to promotional print materials.',
						},
						{
							icon: Palette,
							title: 'Creative Designs',
							description: 'Visual concepts that communicate your ideas.',
						},
						{
							icon: Signpost,
							title: 'Advertising Solutions',
							description: 'Help your business and events get noticed.',
						},
					].map((item) => {
						const Icon = item.icon;

						return (
							<div key={item.title} className='flex gap-4'>
								<div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/[0.08] text-orange-500'>
									<Icon size={22} />
								</div>

								<div>
									<h3 className='font-serif text-lg text-[#f5eee5]'>
										{item.title}
									</h3>
									<p className='mt-2 text-xs leading-6 text-[#9e9081]'>
										{item.description}
									</p>
								</div>
							</div>
						);
					})}
				</div>
			</section>

			{/* Main services */}
			<section className='relative z-10 px-5 py-20 md:py-24'>
				<div className='mx-auto max-w-[1100px]'>
					<div className='mb-12 flex flex-wrap items-end justify-between gap-5'>
						<div>
							<div className='mb-4 flex items-center gap-2'>
								<span className='h-px w-5 bg-orange-500' />
								<span className='text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
									OUR SERVICES
								</span>
							</div>

							<h2 className='font-serif text-4xl text-[#f5eee5] md:text-5xl'>
								What We <span className='italic text-orange-500'>Do.</span>
							</h2>
						</div>

						<p className='max-w-[300px] text-xs leading-7 text-[#958779]'>
							Explore our range of printing, creative designing and advertising
							services for your business and special occasions.
						</p>
					</div>

					<div className='grid gap-5 md:grid-cols-2'>
						{services.map((service) => {
							const Icon = service.icon;

							return (
								<article
									key={service.id}
									className='group overflow-hidden rounded-3xl border border-[#38271b] bg-[#120f0b] transition duration-300 hover:-translate-y-1 hover:border-orange-500/50'
								>
									{/* Service image */}
									<div className='relative h-[220px] overflow-hidden'>
										<img
											src={service.image}
											alt={service.title}
											loading='lazy'
											className='h-full w-full object-cover opacity-65 transition duration-700 group-hover:scale-105 group-hover:opacity-85'
										/>

										<div className='absolute inset-0 bg-gradient-to-t from-[#120f0b] via-black/10 to-transparent' />

										<div className='absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-xl border border-orange-500/30 bg-[#100d09]/80 text-orange-500 backdrop-blur'>
											<Icon size={23} />
										</div>

										<span className='absolute right-6 top-7 font-serif text-lg text-white/70'>
											/ {service.id}
										</span>

										<div className='absolute bottom-5 left-6'>
											<span className='text-[9px] font-bold tracking-[2px] text-orange-400'>
												{service.subtitle}
											</span>

											<h3 className='mt-2 font-serif text-2xl text-white'>
												{service.title}
											</h3>
										</div>
									</div>

									{/* Service content */}
									<div className='p-6 sm:p-7'>
										<p className='text-xs leading-7 text-[#a99a89]'>
											{service.description}
										</p>

										<div className='my-6 h-px bg-white/[0.06]' />

										<p className='mb-4 text-[9px] font-bold uppercase tracking-[2px] text-[#837668]'>
											WHAT WE OFFER
										</p>

										<div className='grid gap-3 sm:grid-cols-2'>
											{service.features.map((feature) => (
												<div key={feature} className='flex items-start gap-2'>
													<CheckCircle2
														size={14}
														className='mt-0.5 shrink-0 text-orange-500'
													/>
													<span className='text-[11px] leading-5 text-[#c1b2a1]'>
														{feature}
													</span>
												</div>
											))}
										</div>

										<div className='mt-7 border-t border-white/[0.06] pt-5'>
											<ServiceEnquiry service={service.title} />
										</div>
									</div>
								</article>
							);
						})}
					</div>
				</div>
			</section>

			{/* Process */}
			<section className='relative z-10 border-y border-[#302218] bg-[#100d09] px-5 py-20'>
				<div className='mx-auto max-w-[1100px]'>
					<div className='mb-12 text-center'>
						<div className='mb-4 flex items-center justify-center gap-2'>
							<span className='h-px w-5 bg-orange-500' />
							<span className='text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
								HOW WE WORK
							</span>
							<span className='h-px w-5 bg-orange-500' />
						</div>

						<h2 className='font-serif text-4xl text-[#f5eee5] md:text-5xl'>
							From Idea to{' '}
							<span className='italic text-orange-500'>Impression.</span>
						</h2>

						<p className='mx-auto mt-4 max-w-[460px] text-xs leading-7 text-[#958779]'>
							A straightforward process to help you get the advertising and
							printing solutions you need.
						</p>
					</div>

					<div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
						{process.map((item) => {
							const Icon = item.icon;

							return (
								<div
									key={item.number}
									className='rounded-2xl border border-[#38271b] bg-[#15100b] p-6 transition hover:border-orange-500/40'
								>
									<div className='mb-8 flex items-center justify-between'>
										<span className='font-serif text-3xl text-orange-500'>
											{item.number}
										</span>
										<Icon size={23} className='text-[#b58b68]' />
									</div>

									<h3 className='font-serif text-xl text-[#f5eee5]'>
										{item.title}
									</h3>

									<p className='mt-3 text-xs leading-7 text-[#9e9081]'>
										{item.description}
									</p>
								</div>
							);
						})}
					</div>
				</div>
			</section>

			{/* Why choose us */}
			<section className='relative z-10 px-5 py-20'>
				<div className='mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center'>
					<div>
						<div className='mb-4 flex items-center gap-2'>
							<span className='h-px w-5 bg-orange-500' />
							<span className='text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
								WHY YUVRAJ
							</span>
						</div>

						<h2 className='font-serif text-4xl leading-tight text-[#f5eee5] md:text-5xl'>
							More Than Printing.
							<br />
							<span className='italic text-orange-500'>
								It's About Your Brand.
							</span>
						</h2>

						<p className='mt-6 max-w-[470px] text-sm leading-8 text-[#a99a89]'>
							We understand that every banner, design and advertising material
							represents something important to you. That's why we focus on
							understanding your requirements and finding the right visual
							solution for your needs.
						</p>

						<button
							onClick={openWhatsApp}
							className='mt-8 inline-flex items-center gap-3 rounded-full border border-orange-500/40 px-6 py-3.5 text-xs font-bold text-orange-500 transition hover:bg-orange-600 hover:text-white'
						>
							Talk About Your Project
							<ArrowUpRight size={16} />
						</button>
					</div>

					<div className='grid grid-cols-2 gap-3'>
						{[
							{
								icon: Palette,
								title: 'Creative Approach',
								text: 'Thoughtful visual ideas.',
							},
							{
								icon: Printer,
								title: 'Printing Solutions',
								text: 'Solutions for your needs.',
							},
							{
								icon: MessageCircle,
								title: 'Easy Communication',
								text: 'Direct enquiry through WhatsApp.',
							},
							{
								icon: Layers,
								title: 'Multiple Services',
								text: 'Printing and advertising in one place.',
							},
						].map((item) => {
							const Icon = item.icon;

							return (
								<div
									key={item.title}
									className='rounded-2xl border border-[#38271b] bg-[#120f0b] p-5'
								>
									<Icon size={22} className='mb-6 text-orange-500' />
									<h3 className='font-serif text-lg text-[#f5eee5]'>
										{item.title}
									</h3>
									<p className='mt-2 text-[10px] leading-6 text-[#958779]'>
										{item.text}
									</p>
								</div>
							);
						})}
					</div>
				</div>
			</section>

			{/* CTA */}
			<section className='relative z-10 px-5 pb-24 pt-8'>
				<div className='mx-auto max-w-[1100px] overflow-hidden rounded-3xl border border-orange-500/20 bg-gradient-to-br from-[#21150d] to-[#100d09] px-7 py-16 text-center sm:px-12'>
					<div className='mb-5 flex justify-center'>
						<div className='rounded-2xl border border-orange-500/30 bg-orange-500/10 p-4 text-orange-500'>
							<FileImage size={27} />
						</div>
					</div>

					<h2 className='mx-auto max-w-[650px] font-serif text-4xl leading-tight text-[#f5eee5] md:text-5xl'>
						Let's Create Something
						<span className='italic text-orange-500'> Remarkable.</span>
					</h2>

					<p className='mx-auto mt-5 max-w-[450px] text-xs leading-7 text-[#aa9a89]'>
						Tell us about your business, event or printing requirement. We are
						ready to discuss your next creative project.
					</p>

					<button
						onClick={openWhatsApp}
						className='mt-8 inline-flex items-center gap-3 rounded-full bg-orange-600 px-7 py-4 text-xs font-bold text-white transition hover:-translate-y-1 hover:bg-orange-500'
					>
						<MessageCircle size={17} />
						Get a Free Enquiry
						<ArrowUpRight size={16} />
					</button>
				</div>
			</section>
		</main>
	);
}
