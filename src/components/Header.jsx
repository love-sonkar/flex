import { useEffect, useState } from 'react';
import { NAV } from '../data/navigation';
import { MSG } from '../data/business';
import { waUrl, waLinkProps } from '../utils/whatsapp';
export default function Header() {
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const [active, setActive] = useState('#home');
	useEffect(() => {
		const onScroll = () => setScrolled(scrollY > 10);
		const onKey = (e) => e.key === 'Escape' && setOpen(false);
		addEventListener('scroll', onScroll, { passive: true });
		addEventListener('keydown', onKey);
		const io = new IntersectionObserver(
			(es) =>
				es.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
			{ rootMargin: '-45% 0px -50% 0px' },
		);
		NAV.forEach(([, h]) => {
			const el = document.querySelector(h);
			el && io.observe(el);
		});
		return () => {
			removeEventListener('scroll', onScroll);
			removeEventListener('keydown', onKey);
			io.disconnect();
		};
	}, []);
	return (
		<header className={'top' + (scrolled ? ' s' : '')}>
			<div className='hb'>
				<img src='/logo/logo.png' class='w-[200px] rounded-sm' />
				<a className='logo' href='#home'></a>
				<button
					className='bg'
					aria-expanded={open}
					aria-controls='nv'
					aria-label={open ? 'Close menu' : 'Open menu'}
					onClick={() => setOpen(!open)}
				>
					<span />
					<span />
				</button>
				<ul className={'nv' + (open ? ' open' : '')} id='nv'>
					{NAV.map(([label, href]) => (
						<li key={href}>
							<a
								href={href}
								className={active === href ? 'on' : ''}
								onClick={() => setOpen(false)}
							>
								{label}
							</a>
						</li>
					))}
					<li>
						<a className='btn or' href={waUrl(MSG.hero)} {...waLinkProps}>
							Contact Us
						</a>
					</li>
				</ul>
			</div>
		</header>
	);
}
