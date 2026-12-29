import Header from '../components/Header';
import Footer from '../components/Footer';
import { Outlet } from 'react-router-dom';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import ScrollToTop from '../helper/ScrollToTop';
import SwipeNavigation from '../helper/SwipeNavigation';

export default function Layout() {
	return (
		<div>
			<Header />
			<ScrollToTop />
			<SwipeNavigation>
				<Outlet />
			</SwipeNavigation>

			<Footer />
			<FloatingWhatsApp />
		</div>
	);
}
