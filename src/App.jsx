import { useRef } from 'react';
import useMotion from './hooks/useMotion';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Hero from './components/Hero';
import BrandIntro from './components/BrandIntro';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import WhyChooseUs from './components/WhyChooseUs';
import PrintingGuide from './components/PrintingGuide';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
	const root = useRef(null);
	useMotion(root);
	return (
		<div ref={root}>
			{/* <AnnouncementBar /> */}
			<Header />
			<main>
				<Hero />
				{/* <BrandIntro />
				<Services />
				<Portfolio />
				<WhyChooseUs />
				<PrintingGuide />
				<Testimonials />
				<FAQ />
				<Contact /> */}
			</main>
			<Footer />
			<FloatingWhatsApp />
		</div>
	);
}
