import Header from '../components/Header';
import Footer from '../components/Footer';
import { Outlet } from 'react-router-dom';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import Wrapper from '../components/Wrapper';

export default function Layout() {
	return (
		<div>
			<Header />

			<Outlet />

			<Footer />
			<FloatingWhatsApp />
		</div>
	);
}
