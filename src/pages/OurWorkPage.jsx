import React, { useMemo, useState } from 'react';
import {
	ArrowUpRight,
	ArrowRight,
	X,
	ZoomIn,
	MessageCircle,
	Image as ImageIcon,
	Sparkles,
} from 'lucide-react';

const WHATSAPP_NUMBER = '918871615700';

const categories = [
	'All Work',
	'Flex Printing',
	'Banners',
	'Shop Branding',
	'Events',
	'Creative Design',
];

const projects = [
	{
		id: 1,
		title: 'Outdoor Flex Advertising',
		category: 'Flex Printing',
		description:
			'Large-format flex printing for impactful outdoor business promotions.',
		image:
			'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1000&q=85',
		size: 'large',
	},
	{
		id: 2,
		title: 'Promotional Banner',
		category: 'Banners',
		description: 'Promotional banner concepts designed to attract attention.',
		image:
			'https://images.unsplash.com/photo-1504274066651-8d31a536b11a?w=800&q=85',
		size: 'normal',
	},
	{
		id: 3,
		title: 'Business Branding',
		category: 'Shop Branding',
		description:
			'Creative visual presentation for business spaces and storefronts.',
		image:
			'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=85',
		size: 'normal',
	},
	{
		id: 4,
		title: 'Event Advertising',
		category: 'Events',
		description:
			'Visual advertising and event presentation ideas for special occasions.',
		image:
			'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1000&q=85',
		size: 'large',
	},
	{
		id: 5,
		title: 'Creative Visual Design',
		category: 'Creative Design',
		description: 'Creative compositions and visual concepts for advertising.',
		image:
			'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&q=85',
		size: 'normal',
	},
	{
		id: 6,
		title: 'Print Production',
		category: 'Flex Printing',
		description:
			'Professional print production and large-format printing inspiration.',
		image:
			'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=85',
		size: 'normal',
	},
	{
		id: 7,
		title: 'Business Promotion',
		category: 'Banners',
		description: 'Promotional display concepts for brands and businesses.',
		image:
			'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1000&q=85',
		size: 'large',
	},
	{
		id: 8,
		title: 'Brand Identity',
		category: 'Creative Design',
		description: 'Visual identity and graphic design inspiration.',
		image:
			'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=85',
		size: 'normal',
	},
];

export default function OurWorkPage() {
	const [activeCategory, setActiveCategory] = useState('All Work');
	const [selectedProject, setSelectedProject] = useState(null);

	const filteredProjects = useMemo(() => {
		if (activeCategory === 'All Work') return projects;

		return projects.filter((project) => project.category === activeCategory);
	}, [activeCategory]);

	const openWhatsApp = () => {
		const message = encodeURIComponent(
			'Hello Yuvraj Advertising & Flex Printing! I saw your work and would like to discuss a similar project.',
		);

		window.open(
			`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
			'_blank',
			'noopener,noreferrer',
		);
	};

	return (
		<main className='min-h-screen overflow-hidden bg-[#090806] text-[#e9dfd2] selection:bg-orange-500 selection:text-white'>
			{/* Ambient background */}
			<div className='pointer-events-none fixed inset-0 overflow-hidden'>
				<div className='absolute -left-48 top-40 h-96 w-96 rounded-full bg-orange-600/[0.04] blur-[120px]' />
				<div className='absolute -right-48 top-[800px] h-96 w-96 rounded-full bg-orange-600/[0.04] blur-[120px]' />
			</div>

			{/* Hero */}
			<section className='relative z-10 px-5 pb-12 pt-20 md:pb-16 md:pt-28'>
				<div className='mx-auto max-w-[1100px]'>
					<div className='mb-5 flex items-center gap-2'>
						<span className='h-px w-6 bg-orange-500' />
						<span className='text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
							OUR PORTFOLIO
						</span>
					</div>

					<div className='grid gap-8 md:grid-cols-[1.3fr_0.7fr] md:items-end'>
						<div>
							<h1 className='max-w-[750px] font-serif text-5xl leading-[1.08] tracking-tight text-[#f5eee5] sm:text-6xl md:text-[76px]'>
								Work That
								<br />
								Makes an
								<span className='italic text-orange-500'> Impression.</span>
							</h1>

							<p className='mt-7 max-w-[510px] text-sm leading-8 text-[#b8aa9a]'>
								Every design tells a story. Explore our creative world of
								printing, advertising and visual ideas. Let's make your next
								project stand out.
							</p>
						</div>

						<div className='border-l border-orange-500/30 pb-2 pl-6'>
							<ImageIcon size={26} className='mb-5 text-orange-500' />
							<p className='font-serif text-2xl leading-relaxed text-[#e9dfd2]'>
								Creative ideas.
								<br />
								<span className='italic text-orange-500'>Visible results.</span>
							</p>
							<p className='mt-3 text-[10px] tracking-wider text-[#817466]'>
								YUVRAJ ADVERTISING & FLEX PRINTING
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Portfolio stats */}
			<section className='relative z-10 px-5 pb-12'>
				<div className='mx-auto grid max-w-[1100px] grid-cols-2 gap-3 sm:grid-cols-4'>
					{[
						['01', 'Flex Printing'],
						['02', 'Banner Designs'],
						['03', 'Shop Branding'],
						['04', 'Creative Work'],
					].map(([number, label]) => (
						<div
							key={number}
							className='rounded-2xl border border-[#33251a] bg-[#120f0b] p-5'
						>
							<span className='font-serif text-2xl text-orange-500'>
								/{number}
							</span>
							<p className='mt-3 text-[11px] text-[#b8aa9a]'>{label}</p>
						</div>
					))}
				</div>
			</section>

			{/* Portfolio gallery */}
			<section className='relative z-10 px-5 py-16'>
				<div className='mx-auto max-w-[1100px]'>
					<div className='mb-8 flex flex-wrap items-end justify-between gap-5'>
						<div>
							<div className='mb-4 flex items-center gap-2'>
								<span className='h-px w-5 bg-orange-500' />
								<span className='text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
									SELECTED PROJECTS
								</span>
							</div>

							<h2 className='font-serif text-3xl text-[#f5eee5] md:text-4xl'>
								Explore Our{' '}
								<span className='italic text-orange-500'>Work.</span>
							</h2>
						</div>

						<p className='text-xs text-[#817466]'>
							{filteredProjects.length} projects displayed
						</p>
					</div>

					{/* Category filters */}
					<div className='mb-9 flex gap-2 overflow-x-auto pb-3'>
						{categories.map((category) => (
							<button
								key={category}
								onClick={() => setActiveCategory(category)}
								className={`shrink-0 rounded-full border px-5 py-3 text-[11px] font-semibold transition-all duration-300 ${
									activeCategory === category
										? 'border-orange-500 bg-orange-600 text-white shadow-[0_5px_20px_rgba(234,88,12,0.18)]'
										: 'border-[#39291e] bg-[#120f0b] text-[#aa9a89] hover:border-orange-500/50 hover:text-orange-500'
								}`}
							>
								{category}
							</button>
						))}
					</div>

					{/* Image gallery */}
					<div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
						{filteredProjects.map((project) => (
							<article
								key={project.id}
								className='group relative cursor-pointer overflow-hidden rounded-2xl border border-[#38271b] bg-[#120f0b]'
								onClick={() => setSelectedProject(project)}
							>
								<div className='relative h-[270px] overflow-hidden sm:h-[300px]'>
									<img
										src={project.image}
										alt={project.title}
										loading='lazy'
										className='h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-110 group-hover:opacity-100'
									/>

									<div className='absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-90' />

									<div className='absolute right-4 top-4 rounded-full border border-white/20 bg-black/30 p-3 text-white opacity-0 backdrop-blur transition group-hover:opacity-100'>
										<ZoomIn size={18} />
									</div>

									<div className='absolute bottom-0 left-0 right-0 p-5'>
										<span className='mb-2 inline-block rounded-full border border-orange-500/30 bg-black/50 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-orange-400 backdrop-blur'>
											{project.category}
										</span>

										<h3 className='font-serif text-xl text-white'>
											{project.title}
										</h3>
									</div>
								</div>

								<div className='flex items-center justify-between border-t border-white/[0.05] px-5 py-4'>
									<span className='text-[10px] text-[#998b7b]'>
										View project
									</span>
									<ArrowUpRight
										size={16}
										className='text-orange-500 transition group-hover:translate-x-1 group-hover:-translate-y-1'
									/>
								</div>
							</article>
						))}
					</div>

					{filteredProjects.length === 0 && (
						<div className='rounded-2xl border border-[#38271b] bg-[#120f0b] py-20 text-center'>
							<ImageIcon className='mx-auto mb-4 text-orange-500' size={30} />
							<p className='font-serif text-xl text-white'>No projects found</p>
							<button
								onClick={() => setActiveCategory('All Work')}
								className='mt-4 text-xs text-orange-500 hover:text-orange-400'
							>
								View all projects
							</button>
						</div>
					)}

					<p className='mt-6 text-[10px] leading-6 text-[#75695d]'>
						Gallery currently contains illustrative placeholder photographs.
						Replace them with your actual completed projects before publishing.
					</p>
				</div>
			</section>

			{/* Project preview modal */}
			{selectedProject && (
				<div
					className='fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md'
					onClick={() => setSelectedProject(null)}
					role='presentation'
				>
					<div
						className='relative w-full max-w-[750px] overflow-hidden rounded-3xl border border-[#4a3020] bg-[#120f0b]'
						onClick={(e) => e.stopPropagation()}
					>
						<button
							onClick={() => setSelectedProject(null)}
							aria-label='Close preview'
							className='absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-black/70 p-3 text-white hover:bg-orange-600'
						>
							<X size={19} />
						</button>

						<img
							src={selectedProject.image}
							alt={selectedProject.title}
							className='max-h-[60vh] w-full object-cover'
						/>

						<div className='p-7'>
							<span className='text-[10px] font-bold uppercase tracking-widest text-orange-500'>
								{selectedProject.category}
							</span>

							<h3 className='mt-3 font-serif text-3xl text-white'>
								{selectedProject.title}
							</h3>

							<p className='mt-3 text-sm leading-7 text-[#aa9a89]'>
								{selectedProject.description}
							</p>

							<button
								onClick={openWhatsApp}
								className='mt-6 inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-xs font-bold text-white transition hover:bg-orange-500'
							>
								<MessageCircle size={16} />
								Enquire About Similar Work
								<ArrowUpRight size={15} />
							</button>
						</div>
					</div>
				</div>
			)}

			{/* CTA */}
			<section className='relative z-10 px-5 py-20'>
				<div className='mx-auto max-w-[1100px] rounded-3xl border border-orange-500/20 bg-gradient-to-br from-[#21150d] to-[#100d09] px-7 py-16 text-center sm:px-12'>
					<Sparkles className='mx-auto mb-6 text-orange-500' size={28} />

					<h2 className='mx-auto max-w-[650px] font-serif text-4xl leading-tight text-[#f5eee5] md:text-5xl'>
						Have Something
						<span className='italic text-orange-500'> in Mind?</span>
					</h2>

					<p className='mx-auto mt-5 max-w-[450px] text-xs leading-7 text-[#aa9a89]'>
						Let's turn your idea into something people notice. Tell us about
						your next printing or advertising project.
					</p>

					<button
						onClick={openWhatsApp}
						className='mt-8 inline-flex items-center gap-3 rounded-full bg-orange-600 px-7 py-4 text-xs font-bold text-white transition hover:-translate-y-1 hover:bg-orange-500'
					>
						Start Your Project
						<ArrowUpRight size={16} />
					</button>
				</div>
			</section>
		</main>
	);
}
