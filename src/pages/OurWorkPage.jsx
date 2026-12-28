import React, { useMemo, useState } from 'react';
import {
	ArrowUpRight,
	ArrowRight,
	X,
	ZoomIn,
	MessageCircle,
	Image as ImageIcon,
} from 'lucide-react';
import { DESIGN } from '../data/designs';

const WHATSAPP_NUMBER = '918871615700';

const categories = [
	'सभी काम',
	'फ्लेक्स प्रिंटिंग',
	'बैनर एवं पोस्टर',
	'शॉप ब्रांडिंग',
	'शादी एवं इवेंट',
	'क्रिएटिव डिजाइन',
];

// आपके वास्तविक DESIGN IDs के अनुसार categories
const categoryById = {
	1: 'शॉप ब्रांडिंग',
	2: 'फ्लेक्स प्रिंटिंग',
	3: 'बैनर एवं पोस्टर',
	4: 'शादी एवं इवेंट',
	5: 'शादी एवं इवेंट',
	6: 'शादी एवं इवेंट',
	7: 'क्रिएटिव डिजाइन',
	8: 'शादी एवं इवेंट',
	9: 'बैनर एवं पोस्टर',
};

// DESIGN data को category के साथ तैयार करें
const projects = DESIGN.map((project) => ({
	...project,
	category: project.category || categoryById[project.id] || 'क्रिएटिव डिजाइन',
	description:
		project.description ||
		'हमारे द्वारा तैयार किया गया आकर्षक डिजाइन और प्रिंटिंग का काम।',
}));

function SectionLabel({ children }) {
	return (
		<div className='mb-4 flex items-center gap-2'>
			<span className='h-px w-6 bg-orange-500' />
			<span className='text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
				{children}
			</span>
		</div>
	);
}

export default function OurWorkPage() {
	const [activeCategory, setActiveCategory] = useState('सभी काम');
	const [selectedProject, setSelectedProject] = useState(null);

	// Category के अनुसार projects filter करें
	const filteredProjects = useMemo(() => {
		if (activeCategory === 'सभी काम') return projects;

		return projects.filter((project) => project.category === activeCategory);
	}, [activeCategory]);

	const openWhatsApp = () => {
		const message = encodeURIComponent(
			'नमस्ते युवराज एडवरटाइजिंग एंड फ्लेक्स प्रिंटिंग! मैंने आपका काम देखा और इसी तरह का प्रोजेक्ट करवाना चाहता हूँ।',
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
					<SectionLabel>हमारा पोर्टफोलियो</SectionLabel>

					<div className='grid gap-8 md:grid-cols-[1.3fr_0.7fr] md:items-end'>
						<div>
							<h1 className='max-w-[750px] font-serif text-5xl leading-[1.08] tracking-tight text-[#f5eee5] sm:text-6xl md:text-[76px]'>
								ऐसा काम जो
								<br />
								बनाए आपकी
								<span className='italic text-orange-500'> अलग पहचान।</span>
							</h1>

							<p className='mt-7 max-w-[510px] text-sm leading-8 text-[#b8aa9a]'>
								हर डिजाइन की अपनी एक कहानी होती है। हमारे द्वारा किए गए
								प्रिंटिंग, विज्ञापन और क्रिएटिव डिजाइन के काम देखें। आपके अगले
								प्रोजेक्ट को भी खास पहचान देते हैं।
							</p>
						</div>

						<div className='border-l border-orange-500/30 pb-2 pl-6'>
							<ImageIcon size={26} className='mb-5 text-orange-500' />
							<p className='font-serif text-2xl leading-relaxed text-[#e9dfd2]'>
								नए विचार।
								<br />
								<span className='italic text-orange-500'>शानदार परिणाम।</span>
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
						['01', 'फ्लेक्स प्रिंटिंग'],
						['02', 'बैनर एवं पोस्टर'],
						['03', 'शॉप ब्रांडिंग'],
						['04', 'क्रिएटिव डिजाइन'],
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
							<SectionLabel>हमारे चुनिंदा प्रोजेक्ट</SectionLabel>

							<h2 className='font-serif text-3xl text-[#f5eee5] md:text-4xl'>
								हमारे काम की{' '}
								<span className='italic text-orange-500'>एक झलक।</span>
							</h2>
						</div>

						<p className='text-xs text-[#817466]'>
							{filteredProjects.length} प्रोजेक्ट दिखाए जा रहे हैं
						</p>
					</div>

					{/* Category filters */}
					<div className='mb-9 flex gap-2 overflow-x-auto pb-3'>
						{categories.map((category) => (
							<button
								type='button'
								key={category}
								onClick={() => setActiveCategory(category)}
								aria-pressed={activeCategory === category}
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

					{/* Filtered image gallery */}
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
										alt={project.alt || project.title}
										loading='lazy'
										className='h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-110 group-hover:opacity-100'
									/>

									<div className='absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-90' />

									<div className='absolute right-4 top-4 rounded-full border border-white/20 bg-black/30 p-3 text-white opacity-0 backdrop-blur transition group-hover:opacity-100'>
										<ZoomIn size={18} />
									</div>

									<div className='absolute bottom-0 left-0 right-0 p-5'>
										<span className='mb-2 inline-block rounded-full border border-orange-500/30 bg-black/50 px-3 py-1.5 text-[9px] font-bold tracking-wider text-orange-400 backdrop-blur'>
											{project.category}
										</span>

										<h3 className='font-serif text-xl text-white'>
											{project.title}
										</h3>
									</div>
								</div>

								<div className='flex items-center justify-between border-t border-white/[0.05] px-5 py-4'>
									<span className='text-[10px] text-[#998b7b]'>
										प्रोजेक्ट देखें
									</span>
									<ArrowUpRight
										size={16}
										className='text-orange-500 transition group-hover:translate-x-1 group-hover:-translate-y-1'
									/>
								</div>
							</article>
						))}
					</div>

					{/* Empty state */}
					{filteredProjects.length === 0 && (
						<div className='rounded-2xl border border-[#38271b] bg-[#120f0b] py-20 text-center'>
							<ImageIcon className='mx-auto mb-4 text-orange-500' size={30} />
							<p className='font-serif text-xl text-white'>
								इस श्रेणी में अभी कोई प्रोजेक्ट नहीं है।
							</p>
							<button
								type='button'
								onClick={() => setActiveCategory('सभी काम')}
								className='mt-4 text-xs text-orange-500 hover:text-orange-400'
							>
								सभी प्रोजेक्ट देखें
							</button>
						</div>
					)}
				</div>
			</section>

			{/* Project preview modal */}
			{selectedProject && (
				<div
					className='fixed inset-0 z-[10000] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md'
					onClick={() => setSelectedProject(null)}
					role='presentation'
				>
					<div
						className='relative w-full max-w-[750px] overflow-hidden rounded-3xl border border-[#4a3020] bg-[#120f0b]'
						onClick={(e) => e.stopPropagation()}
					>
						<button
							type='button'
							onClick={() => setSelectedProject(null)}
							aria-label='प्रीव्यू बंद करें'
							className='absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-black/70 p-3 text-white hover:bg-orange-600'
						>
							<X size={19} />
						</button>

						<img
							src={selectedProject.image}
							alt={selectedProject.alt || selectedProject.title}
							className='max-h-[60vh] w-full object-cover'
						/>

						<div className='p-7'>
							<span className='text-[10px] font-bold tracking-widest text-orange-500'>
								{selectedProject.category}
							</span>

							<h3 className='mt-3 font-serif text-3xl text-white'>
								{selectedProject.title}
							</h3>

							<p className='mt-3 text-sm leading-7 text-[#aa9a89]'>
								{selectedProject.description}
							</p>

							<button
								type='button'
								onClick={openWhatsApp}
								className='mt-6 inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-xs font-bold text-white transition hover:bg-orange-500'
							>
								<MessageCircle size={16} />
								इसी तरह का काम करवाएं
								<ArrowUpRight size={15} />
							</button>
						</div>
					</div>
				</div>
			)}
		</main>
	);
}
