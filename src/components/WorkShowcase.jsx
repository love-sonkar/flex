import { ArrowUpRight, Play, Sparkles } from 'lucide-react';

const SHOWCASE = [
	{
		id: 1,
		title: 'Creative Flex Designing',
		description: 'From creative concepts to stunning printed designs.',
		video: '/videos/work-1.mp4',
		autoPlay: true,
		results: ['/images/results/result-1.webp'],
	},
	{
		id: 2,
		title: 'It Training Center poster',
		description: 'Beautiful designs for festive celebrations and events.',
		video: '/videos/work-2.mp4',
		autoPlay: false,
		results: ['/images/results/result-3.webp'],
	},
	{
		id: 3,
		title: 'Durga samiti poster',
		description: 'Professional printing that makes every brand stand out.',
		video: '/videos/work-3.mp4',
		autoPlay: false,
		results: ['/images/results/result-2.webp'],
	},
];

export default function WorkShowcase() {
	return (
		<section
			id='showcase'
			className='relative overflow-hidden border-b border-white/[0.06] bg-[#090909] px-5 py-20 sm:px-8 sm:py-28'
		>
			{/* Background glow */}
			<div className='pointer-events-none absolute -right-40 top-20 h-[400px] w-[400px] rounded-full bg-orange-600/[0.07] blur-[130px]' />

			<div className='relative mx-auto max-w-[1280px]'>
				{/* Section heading */}
				<div className='mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end'>
					<div className='max-w-2xl'>
						<div className='mb-5 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/[0.07] px-4 py-2'>
							<Sparkles size={14} className='text-orange-500' />
							<span className='text-[10px] font-bold uppercase tracking-[2px] text-orange-400'>
								Our Work in Action
							</span>
						</div>

						<h2 className='font-serif text-4xl font-extrabold leading-tight text-[#f5f0e9] sm:text-5xl md:text-6xl'>
							From Design to
							<span className='italic text-orange-500'> Reality.</span>
						</h2>

						<p className='mt-5 max-w-xl text-sm leading-8 text-[#aaa39a] sm:text-base'>
							Har design ke peeche hai creativity aur har print mein hai
							quality. Dekhiye hamare kaam ka process aur final results.
						</p>
					</div>

					<a
						href='/work'
						className='group inline-flex w-fit items-center gap-2 text-sm font-semibold text-orange-400 transition-colors hover:text-orange-300'
					>
						Explore All Work
						<ArrowUpRight
							size={17}
							className='transition-transform group-hover:-translate-y-1 group-hover:translate-x-1'
						/>
					</a>
				</div>

				{/* Showcase cards */}
				<div className='grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3'>
					{SHOWCASE.map((item, index) => (
						<article
							key={item.id}
							className='group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101010] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/30'
						>
							{/* Card heading */}
							<div className='p-5 pb-4'>
								<div className='mb-3 flex items-center justify-between'>
									<span className='text-[10px] font-bold uppercase tracking-[2px] text-orange-500'>
										Project 0{index + 1}
									</span>
									<Play size={15} className='text-[#76685d]' />
								</div>

								<h3 className='font-serif text-2xl font-bold text-[#f5f0e9]'>
									{item.title}
								</h3>

								<p className='mt-2 text-xs leading-6 text-[#999087]'>
									{item.description}
								</p>
							</div>

							{/* Vertical video */}
							<div className='mx-5 overflow-hidden rounded-xl border border-white/[0.08] bg-black'>
								<video
									src={item.video}
									controls
									playsInline
									preload='metadata'
									muted
									autoPlay={item.autoPlay ?? false}
									className='aspect-[9/16] max-h-[520px] w-full object-cover'
								>
									Your browser does not support video playback.
								</video>
							</div>

							{/* Final results */}
							<div className='p-5'>
								<div className='mb-4 flex items-center justify-between'>
									<p className='text-[10px] font-bold uppercase tracking-[2px] text-[#c5b8aa]'>
										Final Results
									</p>
									<span className='h-px flex-1 ml-4 bg-white/[0.08]' />
								</div>

								<div className=''>
									{item.results.map((image, imageIndex) => (
										<div
											key={image}
											className='group/image overflow-hidden rounded-lg border border-white/[0.08] bg-[#1a1a1a]'
										>
											<img
												src={image}
												alt={`${item.title} final result ${imageIndex + 1}`}
												loading='lazy'
												className='aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover/image:scale-105'
											/>
										</div>
									))}
								</div>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
