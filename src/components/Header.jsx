import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';
import { NAV } from '../data/navigation';
import { waLinkProps, waUrl } from '../utils/whatsapp';

export default function Header() {
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 10);
		const onKey = (e) => {
			if (e.key === 'Escape') setOpen(false);
		};

		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('keydown', onKey);

		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('keydown', onKey);
		};
	}, []);

	const location = useLocation();

	const isActiveRoute = (href) => {
		const currentPath = location.pathname.replace(/\/+$/, '') || '/';
		const targetPath = href.replace(/\/+$/, '') || '/';

		return targetPath === '/'
			? currentPath === '/'
			: currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
	};
	return (
		<header
			className={`fixed inset-x-0 top-0 z-[999] border-b transition-all duration-300 ${
				scrolled
					? 'border-orange-500/20 bg-[#080808]/95 shadow-xl shadow-black/20 backdrop-blur-xl'
					: 'border-white/[0.08] bg-[#080808]'
			}`}
		>
			<div
				className='mx-auto flex h-[78px] max-w-[1200px] items-center justify-between '
				style={{ margin: '0 auto' }}
			>
				{/* Logo */}
				<Link
					to='/'
					className='inline-flex h-[55px] items-center rounded-full bg-white pl-1 pr-2'
					style={{ backgroundColor: '#ffff !important' }}
				>
					<img
						src='/logo/logo2.png'
						alt='Yuvraj Advertising & Flex Printing'
						className='block w-[180px] object-contain'
					/>
				</Link>

				{/* Desktop Navigation */}
				<nav className='hidden items-center gap-8 lg:flex'>
					{NAV.map(([label, href]) => {
						const active = isActiveRoute(href);

						return (
							<NavLink
								key={href}
								to={href}
								className={`group relative py-2 text-[13px] font-medium tracking-wide transition-colors duration-200 ${
									active ? 'text-white' : 'text-neutral-400 hover:text-white'
								}`}
							>
								{label}

								<span
									className={`absolute -bottom-0.5 left-0 h-[2px] bg-orange-500 transition-all duration-300 ${
										active ? 'w-full' : 'w-0 group-hover:w-full'
									}`}
								/>
							</NavLink>
						);
					})}
				</nav>

				{/* Desktop Contact */}
				<div className='hidden items-center gap-6 lg:flex'>
					<a href='tel:+918871615700' className='group flex items-center gap-3'>
						<span className='flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-orange-500 transition group-hover:border-orange-500/40 group-hover:bg-orange-500/10'>
							<Phone size={15} />
						</span>
						<span>
							<span className='block text-[10px] uppercase tracking-[0.15em] text-neutral-500'>
								Have a project?
							</span>
							<span className='text-sm font-semibold text-white'>
								+91 88716 15700
							</span>
						</span>
					</a>

					<NavLink
						to={waUrl()}
						{...waLinkProps}
						className='group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md !px-6 !py-3 text-xs font-bold uppercase tracking-wider text-black !bg-orange-500 transition-all duration-300 hover:!bg-orange-400'
					>
						Let's Talk
						<ArrowUpRight
							size={15}
							className='transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
						/>
					</NavLink>
				</div>

				{/* Mobile Menu Toggle */}
				<button
					type='button'
					onClick={() => setOpen(!open)}
					aria-label={open ? 'Close menu' : 'Open menu'}
					aria-expanded={open}
					aria-controls='mobile-navigation'
					className='flex h-11 w-11 items-center justify-center rounded-sm border border-white/10 bg-white/[0.04] text-white transition hover:border-orange-500/50 hover:text-orange-500 lg:hidden'
				>
					{open ? <X size={21} /> : <Menu size={21} />}
				</button>
			</div>

			{/* Mobile Navigation */}
			<div
				id='mobile-navigation'
				className={`overflow-hidden border-t border-white/[0.06] bg-[#080808] transition-all duration-300 lg:hidden ${
					open
						? 'max-h-[600px] opacity-100'
						: 'max-h-0 border-transparent opacity-0'
				}`}
			>
				<nav className='px-5 pb-6 pt-3 sm:px-8'>
					<div className='flex flex-col'>
						{NAV.map(([label, href], index) => (
							<NavLink
								key={href}
								to={href}
								end={href === '/'}
								onClick={() => setOpen(false)}
								className={({ isActive }) =>
									`flex items-center justify-between border-b border-white/[0.07] py-4 text-sm font-medium transition-colors ${
										isActive
											? 'text-orange-500'
											: 'text-neutral-300 hover:text-white'
									}`
								}
							>
								{label}
								<ArrowUpRight size={15} className='opacity-40' />
							</NavLink>
						))}
					</div>

					<div className='mt-6 flex flex-col gap-4'>
						<a
							href='tel:+918871615700'
							className='flex items-center gap-3 text-sm text-neutral-300'
						>
							<Phone size={16} className='text-orange-500' />
							+91 88716 15700
						</a>

						<NavLink
							to='/contact'
							onClick={() => setOpen(false)}
							className='flex items-center justify-center gap-2 rounded-sm bg-orange-500 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-orange-400'
						>
							Let's Talk
							<ArrowUpRight size={15} />
						</NavLink>
					</div>
				</nav>
			</div>
		</header>
	);
}
