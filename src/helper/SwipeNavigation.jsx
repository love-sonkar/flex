import { useCallback, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const ROUTES = ['/', '/about', '/services', '/work', '/contact'];

const SWIPE_THRESHOLD = 90;

export default function SwipeNavigation({ children }) {
	const navigate = useNavigate();
	const location = useLocation();
	const touchStart = useRef(null);

	const currentPath = location.pathname.replace(/\/+$/, '') || '/';

	const handleTouchStart = useCallback((event) => {
		if (event.touches.length !== 1) return;

		touchStart.current = {
			x: event.touches[0].clientX,
			y: event.touches[0].clientY,
		};
	}, []);

	const handleTouchEnd = useCallback(
		(event) => {
			if (!touchStart.current || event.changedTouches.length !== 1) return;

			const deltaX = event.changedTouches[0].clientX - touchStart.current.x;
			const deltaY = event.changedTouches[0].clientY - touchStart.current.y;

			touchStart.current = null;

			// Ignore vertical scrolling and small movements.
			if (
				Math.abs(deltaX) < SWIPE_THRESHOLD ||
				Math.abs(deltaX) < Math.abs(deltaY) * 1.5
			) {
				return;
			}

			const currentIndex = ROUTES.indexOf(currentPath);

			if (currentIndex === -1) return;

			// Ignore swipes on the first and last pages.
			if (deltaX < 0 && currentIndex < ROUTES.length - 1) {
				navigate(ROUTES[currentIndex + 1]);
			} else if (deltaX > 0 && currentIndex > 0) {
				navigate(ROUTES[currentIndex - 1]);
			}
		},
		[currentPath, navigate],
	);

	const handleTouchCancel = useCallback(() => {
		touchStart.current = null;
	}, []);

	return (
		<div
			onTouchStart={handleTouchStart}
			onTouchEnd={handleTouchEnd}
			onTouchCancel={handleTouchCancel}
			className='min-h-screen'
		>
			{children}
		</div>
	);
}
