import { Link, NavLink } from 'react-router-dom';
import {
	ArrowUpRight,
	MapPin,
	Phone,
	MessageCircle,
	Instagram,
	Facebook,
	MoveUpRight,
} from 'lucide-react';

import { NAV } from '../data/navigation';
import { BIZ } from '../data/business';
import { waUrl, waLinkProps } from '../utils/whatsapp';

export default function Footer() {
	return (
		<footer className='relative overflow-hidden border-t border-white/[0.08] bg-[#080808] text-white'>
			{/* Decorative background */}
			<div className='pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-orange-500/[0.06] blur-[100px]' />

			<div
				className='relative mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12'
				style={{ margin: '0 auto' }}
			>
				{/* Main Footer */}
				<div className='grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-14 lg:grid-cols-[1.4fr_0.7fr_1fr] lg:gap-20 lg:py-16'>
					{/* Brand */}
					<div>
						<Link
							to='/'
							className='inline-flex h-[60px] items-center rounded-full bg-white px-3'
							style={{ backgroundColor: '#ffff !important' }}
						>
							<img
								src='/logo/logo2.png'
								alt='Yuvraj Advertising & Flex Printing'
								className='block w-[180px] object-contain'
							/>
						</Link>

						<p className='max-w-sm text-sm leading-7 text-neutral-400'>
							Turning creative ideas into impactful visual experiences. From
							flex printing to complete advertising solutions, we help your
							brand stand out.
						</p>

						<div className='mt-7 flex items-center gap-3'>
							<span className='h-[2px] w-8 bg-orange-500' />
							<span className='text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-500'>
								Your Ideas. Our Creativity.
							</span>
						</div>
					</div>

					{/* Explore */}
					<div>
						<h3 className='mb-7 text-xs font-bold uppercase tracking-[0.2em] text-white'>
							Explore
						</h3>

						<ul className='space-y-4'>
							{NAV.map(([label, href]) => (
								<li key={href}>
									<NavLink
										to={href}
										end={href === '/'}
										className={({ isActive }) =>
											`group inline-flex items-center gap-2 text-sm transition-colors ${
												isActive
													? 'font-semibold text-orange-500'
													: 'text-neutral-400 hover:text-orange-500'
											}`
										}
									>
										<span className='h-1 w-1 rounded-full bg-orange-500 opacity-0 transition-opacity group-hover:opacity-100 group-[.active]:opacity-100' />

										{label}
									</NavLink>
								</li>
							))}
						</ul>
					</div>
					{/* Contact */}
					<div>
						<h3 className='mb-7 text-xs font-bold uppercase tracking-[0.2em] text-white'>
							Get in Touch
						</h3>

						<div className='space-y-5'>
							<a
								href={waUrl()}
								{...waLinkProps}
								className='group flex items-start gap-4'
							>
								<span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/10 bg-white/[0.04] text-orange-500 transition-all group-hover:border-orange-500/40 group-hover:bg-orange-500/10'>
									<MessageCircle size={17} />
								</span>

								<span>
									<span className='mb-1 block text-[10px] uppercase tracking-wider text-neutral-500'>
										WhatsApp / Phone
									</span>
									<span className='text-sm font-medium text-neutral-200 transition-colors group-hover:text-orange-500'>
										{BIZ.display}
									</span>
								</span>
							</a>

							<div className='flex items-start gap-4'>
								<span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/10 bg-white/[0.04] text-orange-500'>
									<MapPin size={17} />
								</span>

								<span>
									<span className='mb-1 block text-[10px] uppercase tracking-wider text-neutral-500'>
										Our Location
									</span>
									<span className='text-sm leading-6 text-neutral-300'>
										Kurud, Chhattisgarh, India
									</span>
								</span>
							</div>

							<a
								href='https://www.google.com/maps/place/Yuvraj+advertising+and+Flex+Printing/@20.8316899,81.7135127,17z/'
								target='_blank'
								rel='noopener noreferrer'
								className='inline-flex items-center gap-2 pt-1 text-xs font-semibold uppercase tracking-wider text-orange-500 transition-colors hover:text-orange-400'
							>
								Get Directions
								<ArrowUpRight size={14} />
							</a>
						</div>
					</div>
				</div>

				{/* CTA Banner */}
				<div className='relative flex flex-col gap-7 overflow-hidden rounded-lg border border-orange-500/20 bg-[#111111] p-6 sm:p-8 md:flex-row md:items-center md:justify-between md:gap-10 lg:p-10'>
					<div className='pointer-events-none absolute -right-10 -top-20 h-48 w-48 rounded-full bg-orange-500/[0.08] blur-3xl' />

					<div className='relative min-w-0'>
						<p className='mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-500'>
							Have a project in mind?
						</p>

						<h3 className='text-xl font-semibold tracking-tight text-white sm:text-2xl'>
							Let's create something amazing.
						</h3>

						<p className='mt-2 text-sm leading-6 text-neutral-400'>
							Tell us what you need. We'll help bring your ideas to life.
						</p>
					</div>

					<a
						href={waUrl()}
						{...waLinkProps}
						className='relative inline-flex min-h-[52px] w-full shrink-0 items-center justify-center gap-3 !px-7 !py-4 text-xs font-bold uppercase tracking-wider text-black !bg-orange-500 transition-all duration-300 hover:!bg-orange-400 sm:w-auto'
					>
						Start a Conversation
						<ArrowUpRight size={16} />
					</a>
				</div>

				{/* Bottom Bar */}
				<div className='mt-10 flex flex-col gap-4 border-t border-white/[0.08] py-6 sm:flex-row sm:items-center sm:justify-between'>
					<p className='text-xs text-neutral-500'>
						© {new Date().getFullYear()} Yuvraj Advertising & Flex Printing.
						<span className='hidden sm:inline'> All rights reserved.</span>
					</p>

					<Link
						to='/'
						className='group inline-flex items-center gap-2 text-xs font-medium text-neutral-400 transition-colors hover:text-orange-500'
					>
						Back to top
						<MoveUpRight
							size={14}
							className='transition-transform group-hover:-translate-y-1 group-hover:translate-x-1'
						/>
					</Link>
				</div>
			</div>
		</footer>
	);
}
