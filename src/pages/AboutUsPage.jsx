import {
	ArrowUpRight,
	Phone,
	MessageCircle,
	MapPin,
	Clock3,
	Printer,
	Palette,
	Layers,
	Image as ImageIcon,
	CheckCircle2,
	Sparkles,
} from 'lucide-react';
import AboutHero from '../components/AboutHero';

const WHATSAPP_NUMBER = '918871615700';

const services = [
	{
		number: '01',
		title: 'फ्लेक्स बैनर प्रिंटिंग',
		description:
			'शानदार रंगों और बेहतरीन क्वालिटी में सभी प्रकार के फ्लेक्स बैनर।',
		icon: Printer,
	},
	{
		number: '02',
		title: 'पोस्टर एवं पम्पलेट प्रिंटिंग',
		description:
			'बिजनेस प्रमोशन, ऑफर और प्रचार के लिए आकर्षक पोस्टर एवं पम्पलेट।',
		icon: ImageIcon,
	},
	{
		number: '03',
		title: 'विनाइल एवं स्टिकर प्रिंटिंग',
		description:
			'दुकानों, वाहनों और विभिन्न सतहों के लिए शानदार स्टिकर एवं विनाइल प्रिंटिंग।',
		icon: Layers,
	},
	{
		number: '04',
		title: 'शॉप ब्रांडिंग एवं विज्ञापन',
		description: 'दुकानों के बोर्ड, बैनर और ब्रांडिंग के लिए आकर्षक डिजाइन।',
		icon: Palette,
	},
	{
		number: '05',
		title: 'राजनीतिक एवं इवेंट प्रिंटिंग',
		description:
			'राजनीतिक कार्यक्रमों, रैलियों, सामाजिक आयोजनों और त्योहारों के लिए प्रिंटिंग।',
		icon: Printer,
	},
	{
		number: '06',
		title: 'कस्टम ग्राफिक डिजाइनिंग',
		description: 'आपकी जरूरत और पसंद के अनुसार क्रिएटिव एवं शानदार डिजाइन।',
		icon: Sparkles,
	},
];

function SectionLabel({ children }) {
	return (
		<div className='mb-4 flex items-center gap-2'>
			<span className='h-[1px] w-5 bg-orange-500' />
			<span className='text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
				{children}
			</span>
		</div>
	);
}

function WhatsAppButton({ children = 'बात करें', className = '' }) {
	const message = encodeURIComponent(
		'नमस्ते युवराज एडवरटाइजिंग एंड फ्लेक्स प्रिंटिंग, मैं आपकी सेवाओं के बारे में जानकारी लेना चाहता हूँ।',
	);

	return (
		<a
			href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
			target='_blank'
			rel='noreferrer'
			className={`inline-flex items-center justify-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-[0_8px_30px_rgba(234,88,12,0.25)] ${className}`}
		>
			<MessageCircle size={15} />
			{children}
			<ArrowUpRight size={15} />
		</a>
	);
}

export default function AboutUsPage() {
	return (
		<main
			id='home'
			className='min-h-screen overflow-hidden bg-[#090806] font-sans text-[#e9dfd2] selection:bg-orange-500 selection:text-white'
		>
			{/* हमारे बारे में */}
			<AboutHero />

			{/* हमारी सेवाएं */}
			<section id='services' className='relative z-10 px-5 py-20 md:py-24'>
				<div className='mx-auto max-w-[1280px]'>
					<SectionLabel>हम क्या करते हैं</SectionLabel>

					<div className='mb-9 flex flex-wrap items-end justify-between gap-4'>
						<div>
							<h2 className='font-serif text-3xl font-bold text-[#f5eee5] md:text-4xl'>
								हमारी प्रिंटिंग सेवाएं
							</h2>

							<p className='mt-3 max-w-xl text-sm leading-7 text-[#a99b8b]'>
								आपके बिजनेस, दुकान और खास आयोजनों के लिए प्रिंटिंग एवं डिजाइनिंग
								की सभी सुविधाएं एक ही जगह।
							</p>
						</div>

						<span className='text-xs text-[#887c70]'>हमारी सेवाएं / 01—06</span>
					</div>

					<div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
						{services.map((service) => {
							const Icon = service.icon;

							return (
								<article
									key={service.number}
									className='group rounded-2xl border border-[#33251a] bg-[#120f0b] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:bg-[#19120d]'
								>
									<div className='mb-8 flex items-center justify-between'>
										<span className='font-serif text-sm text-orange-500'>
											/ {service.number}
										</span>

										<div className='rounded-xl border border-orange-500/20 bg-orange-500/[0.08] p-3 text-orange-500 transition group-hover:bg-orange-500 group-hover:text-white'>
											<Icon size={19} />
										</div>
									</div>

									<h3 className='mb-3 font-serif text-xl font-bold text-[#f2e9de]'>
										{service.title}
									</h3>

									<p className='min-h-[56px] text-xs leading-7 text-[#a99b8b]'>
										{service.description}
									</p>

									<a
										href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
											`नमस्ते, मुझे ${service.title} के बारे में जानकारी चाहिए। कृपया अधिक जानकारी दें।`,
										)}`}
										target='_blank'
										rel='noreferrer'
										className='mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-orange-500 transition group-hover:gap-3'
									>
										जानकारी लें <ArrowUpRight size={13} />
									</a>
								</article>
							);
						})}
					</div>
				</div>
			</section>

			{/* हमें क्यों चुनें */}
			<section className='relative z-10 px-5 py-20'>
				<div className='mx-auto max-w-[1280px] rounded-3xl border border-[#38271b] bg-[#120e0a] p-7 md:p-12'>
					<SectionLabel>हमारा काम करने का तरीका</SectionLabel>

					<h2 className='max-w-[570px] font-serif text-3xl font-bold leading-tight text-[#f5eee5] md:text-4xl'>
						बेहतरीन डिजाइन के साथ{' '}
						<span className='italic text-orange-500'>शानदार प्रिंटिंग।</span>
					</h2>

					<p className='mt-5 max-w-[580px] text-xs leading-7 text-[#aa9c8c] md:text-sm'>
						हम हर काम की शुरुआत आपकी जरूरत को समझने से करते हैं। हमारा प्रयास
						रहता है कि आपको आकर्षक डिजाइन, बेहतरीन प्रिंटिंग और शुरुआत से लेकर
						काम पूरा होने तक एक आसान एवं अच्छा अनुभव मिले।
					</p>

					<div className='mt-9 grid gap-5 sm:grid-cols-2'>
						{[
							'क्रिएटिव विज्ञापन एवं डिजाइनिंग',
							'डिजाइन की बारीकियों पर विशेष ध्यान',
							'आपकी जरूरत के अनुसार कस्टम प्रिंटिंग',
							'ग्राहकों की पसंद और सुझावों को प्राथमिकता',
						].map((item) => (
							<div key={item} className='flex items-center gap-3'>
								<CheckCircle2 className='shrink-0 text-orange-500' size={17} />
								<span className='text-xs text-[#d4c7b8]'>{item}</span>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* संपर्क एवं लोकेशन */}
			<section id='contact' className='relative z-10 px-5 pb-24 pt-12'>
				<div className='mx-auto max-w-[1280px]'>
					<SectionLabel>आइए, मुलाकात करें</SectionLabel>

					<div className='grid gap-10 md:grid-cols-[1.2fr_0.8fr]'>
						<div>
							<h2 className='font-serif text-4xl font-bold leading-tight text-[#f5eee5] md:text-5xl'>
								कोई नया आइडिया है?
								<br />
								<span className='italic text-orange-500'>
									आइए, उसे प्रिंट करें।
								</span>
							</h2>

							<p className='mt-5 max-w-[390px] text-xs leading-7 text-[#aa9c8c]'>
								फ्लेक्स प्रिंटिंग, विज्ञापन डिजाइन या अपनी पसंद की कस्टम
								प्रिंटिंग करवानी है? हमसे संपर्क करें और अपने आइडिया के बारे में
								बताएं।
							</p>

							<WhatsAppButton className='mt-7'>
								व्हाट्सऐप पर बात करें
							</WhatsAppButton>
						</div>

						<div className='space-y-6 rounded-2xl border border-[#34251a] bg-[#120f0b] p-6'>
							<div className='flex gap-4'>
								<MapPin className='shrink-0 text-orange-500' size={19} />

								<div>
									<p className='mb-1 text-[10px] font-bold uppercase tracking-widest text-[#76695d]'>
										हमारा पता
									</p>

									<p className='text-xs leading-6 text-[#ded1c1]'>
										कुरूद, छत्तीसगढ़, भारत
									</p>
								</div>
							</div>

							<div className='h-px bg-white/[0.06]' />

							<div className='flex gap-4'>
								<Phone className='shrink-0 text-orange-500' size={19} />

								<div>
									<p className='mb-1 text-[10px] font-bold uppercase tracking-widest text-[#76695d]'>
										फोन / व्हाट्सऐप
									</p>

									<a
										href='tel:+918871615700'
										className='text-xs text-[#ded1c1] transition hover:text-orange-500'
									>
										+91 88716 15700
									</a>
								</div>
							</div>

							<div className='h-px bg-white/[0.06]' />

							<div className='flex gap-4'>
								<Clock3 className='shrink-0 text-orange-500' size={19} />

								<div>
									<p className='mb-1 text-[10px] font-bold uppercase tracking-widest text-[#76695d]'>
										जानकारी एवं पूछताछ
									</p>

									<p className='text-xs leading-6 text-[#ded1c1]'>
										काम की उपलब्धता और अन्य जानकारी के लिए हमसे संपर्क करें।
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</main>
	);
}
