import {
	ArrowUpRight,
	MessageCircle,
	Printer,
	Image as ImageIcon,
	Palette,
	Store,
	PartyPopper,
	Layers,
	Megaphone,
	Sparkles,
	CheckCircle2,
	PenTool,
	Signpost,
	FileImage,
} from 'lucide-react';

const WHATSAPP_NUMBER = '918871615700';

const services = [
	{
		id: '01',
		title: 'फ्लेक्स बैनर प्रिंटिंग',
		subtitle: 'आपके बिजनेस की अलग पहचान',
		description:
			'दुकानों, बिजनेस प्रमोशन, आउटडोर विज्ञापन और विशेष आयोजनों के लिए शानदार रंगों एवं बेहतरीन क्वालिटी में फ्लेक्स प्रिंटिंग।',
		icon: Printer,
		features: [
			'आउटडोर फ्लेक्स बैनर',
			'बिजनेस प्रमोशनल फ्लेक्स',
			'बड़े आकार की प्रिंटिंग',
			'मनचाहे साइज में प्रिंटिंग',
		],
	},
	{
		id: '02',
		title: 'बैनर, पोस्टर एवं पम्पलेट',
		subtitle: 'आपका संदेश, सबकी नजरों तक',
		description:
			'बिजनेस ऑफर, प्रचार-प्रसार, कार्यक्रम और जरूरी सूचनाओं के लिए आकर्षक बैनर, पोस्टर एवं पम्पलेट डिजाइन और प्रिंट किए जाते हैं।',
		icon: ImageIcon,
		features: [
			'प्रमोशनल बैनर',
			'विज्ञापन पोस्टर',
			'कार्यक्रम के बैनर',
			'कस्टम पोस्टर डिजाइन',
		],
	},
	{
		id: '03',
		title: 'शॉप ब्रांडिंग एवं साइनबोर्ड',
		subtitle: 'आपकी दुकान की अपनी पहचान',
		description:
			'अपनी दुकान और बिजनेस को आकर्षक पहचान दें। दुकानों के बोर्ड, ब्रांडिंग और डिस्प्ले के लिए शानदार डिजाइन एवं प्रिंटिंग।',
		icon: Store,
		features: [
			'शॉप ब्रांडिंग डिजाइन',
			'दुकान के साइनबोर्ड',
			'प्रमोशनल डिस्प्ले',
			'बिजनेस ग्राफिक डिजाइन',
		],
	},
	{
		id: '04',
		title: 'शादी एवं इवेंट प्रिंटिंग',
		subtitle: 'हर खास मौके को बनाएं यादगार',
		description:
			'शादी, जन्मदिन, पारिवारिक समारोह और अन्य विशेष आयोजनों के लिए आकर्षक बैकड्रॉप, बैनर एवं सजावटी प्रिंटिंग।',
		icon: PartyPopper,
		features: [
			'शादी के बैकड्रॉप',
			'जन्मदिन के बैनर',
			'कार्यक्रम की सजावट',
			'कस्टम इवेंट डिजाइन',
		],
	},
	{
		id: '05',
		title: 'ग्राफिक डिजाइनिंग',
		subtitle: 'हर डिजाइन में क्रिएटिविटी',
		description:
			'आपके विचारों को आकर्षक और प्रोफेशनल डिजाइन में बदलते हैं। बिजनेस, विज्ञापन और प्रचार के लिए क्रिएटिव डिजाइनिंग।',
		icon: Palette,
		features: [
			'विज्ञापन डिजाइन',
			'प्रमोशनल ग्राफिक्स',
			'कस्टम डिजाइन',
			'प्रिंटिंग के लिए तैयार डिजाइन',
		],
	},
	{
		id: '06',
		title: 'कस्टम विज्ञापन एवं प्रिंटिंग',
		subtitle: 'आपकी जरूरत, हमारा क्रिएटिव काम',
		description:
			'आपकी जरूरत और आइडिया के अनुसार विशेष विज्ञापन एवं प्रिंटिंग समाधान। अपने प्रोजेक्ट के बारे में बताएं और अपनी पसंद का डिजाइन तैयार करवाएं।',
		icon: Megaphone,
		features: [
			'कस्टम विज्ञापन',
			'बिजनेस प्रमोशन',
			'क्रिएटिव प्रिंटिंग',
			'विशेष प्रोजेक्ट डिजाइन',
		],
	},
];

const process = [
	{
		number: '01',
		title: 'अपना आइडिया बताएं',
		description: 'आपको क्या डिजाइन या प्रिंट करवाना है, हमें बताएं।',
		icon: MessageCircle,
	},
	{
		number: '02',
		title: 'बातचीत एवं डिजाइन',
		description: 'आपकी जरूरत समझकर डिजाइन और प्रिंटिंग पर चर्चा करेंगे।',
		icon: PenTool,
	},
	{
		number: '03',
		title: 'डिजाइन एवं प्रिंटिंग',
		description: 'तय की गई जरूरत के अनुसार आपका काम तैयार किया जाएगा।',
		icon: Printer,
	},
	{
		number: '04',
		title: 'आपका काम तैयार',
		description:
			'आपके बिजनेस या कार्यक्रम के लिए प्रिंटिंग सामग्री तैयार होगी।',
		icon: Sparkles,
	},
];

function ServiceEnquiry({ service }) {
	const message = encodeURIComponent(
		`नमस्ते युवराज एडवरटाइजिंग एवं फ्लेक्स प्रिंटिंग!\n\nमुझे ${service} सेवा के बारे में जानकारी चाहिए। कृपया इसकी कीमत और अन्य जानकारी साझा करें।`,
	);

	return (
		<a
			href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
			target='_blank'
			rel='noreferrer'
			className='group inline-flex items-center gap-2 text-xs font-bold text-orange-500 transition hover:text-orange-400'
		>
			इस सेवा के लिए संपर्क करें
			<ArrowUpRight
				size={15}
				className='transition-transform group-hover:translate-x-1 group-hover:-translate-y-1'
			/>
		</a>
	);
}

export default function ServicesPage() {
	const openWhatsApp = () => {
		const message = encodeURIComponent(
			'नमस्ते युवराज जी! मुझे आपकी प्रिंटिंग एवं विज्ञापन सेवाओं के बारे में जानकारी चाहिए।',
		);

		window.open(
			`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
			'_blank',
			'noopener,noreferrer',
		);
	};

	return (
		<main className='min-h-screen overflow-hidden bg-[#090806] text-[#e9dfd2] selection:bg-orange-500 selection:text-white'>
			{/* Background */}
			<div className='pointer-events-none fixed inset-0 overflow-hidden'>
				<div className='absolute -left-48 top-40 h-96 w-96 rounded-full bg-orange-600/[0.04] blur-[120px]' />
				<div className='absolute -right-48 top-[900px] h-96 w-96 rounded-full bg-orange-600/[0.04] blur-[120px]' />
			</div>

			{/* Hero */}
			<section className='relative z-10 px-5 pb-16 pt-20 md:pb-24 md:pt-28'>
				<div className='mx-auto max-w-[1100px]'>
					<div className='mb-5 flex items-center gap-2'>
						<span className='h-px w-6 bg-orange-500' />
						<span className='text-[10px] font-bold tracking-[3px] text-orange-500'>
							हमारी सेवाएं
						</span>
					</div>

					<div className='grid gap-10 md:grid-cols-[1.3fr_0.7fr] md:items-end'>
						<div>
							<h1 className='max-w-[780px] font-serif text-5xl font-bold leading-[1.15] tracking-tight text-[#f5eee5] sm:text-6xl md:text-[76px]'>
								डिजाइन और प्रिंटिंग।
								<br />
								<span className='italic text-orange-500'>हर जरूरत के लिए।</span>
							</h1>

							<p className='mt-7 max-w-[540px] text-sm leading-8 text-[#b8aa9a]'>
								शानदार फ्लेक्स प्रिंटिंग से लेकर क्रिएटिव डिजाइन और विज्ञापन तक,
								आपके हर आइडिया को आकर्षक रूप देने के लिए हम तैयार हैं। हमारी सभी
								सेवाओं के बारे में जानें।
							</p>

							<button
								onClick={openWhatsApp}
								className='mt-8 inline-flex items-center gap-3 rounded-full bg-orange-600 px-7 py-4 text-xs font-bold text-white transition hover:-translate-y-1 hover:bg-orange-500'
							>
								अपनी जरूरत बताएं
								<ArrowUpRight size={16} />
							</button>
						</div>

						<div className='relative overflow-hidden rounded-3xl border border-orange-500/20 bg-[#15100b] p-7 md:p-9'>
							<div className='absolute -right-10 -top-10 h-40 w-40 rounded-full border border-orange-500/10' />
							<div className='relative'>
								<Layers className='mb-8 text-orange-500' size={30} />

								<p className='font-serif text-3xl leading-relaxed text-[#f5eee5]'>
									एक ही जगह।
									<br />
									कई समाधान।
									<br />
									<span className='italic text-orange-500'>
										आपके हर आइडिया के लिए।
									</span>
								</p>

								<p className='mt-5 text-[10px] tracking-[2px] text-[#817466]'>
									YUVRAJ ADVERTISING & FLEX PRINTING
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Service Introduction */}
			<section className='relative z-10 border-y border-[#302218] bg-[#100d09] px-5 py-12'>
				<div className='mx-auto grid max-w-[1100px] gap-6 md:grid-cols-3'>
					{[
						{
							icon: Printer,
							title: 'प्रिंटिंग सेवाएं',
							description: 'फ्लेक्स से लेकर हर तरह की प्रचार सामग्री।',
						},
						{
							icon: Palette,
							title: 'क्रिएटिव डिजाइन',
							description: 'आपके विचारों को आकर्षक डिजाइन में बदलें।',
						},
						{
							icon: Signpost,
							title: 'विज्ञापन समाधान',
							description: 'आपके बिजनेस और कार्यक्रम को नई पहचान।',
						},
					].map((item) => {
						const Icon = item.icon;

						return (
							<div key={item.title} className='flex gap-4'>
								<div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/[0.08] text-orange-500'>
									<Icon size={22} />
								</div>

								<div>
									<h3 className='font-serif text-lg text-[#f5eee5]'>
										{item.title}
									</h3>
									<p className='mt-2 text-xs leading-6 text-[#9e9081]'>
										{item.description}
									</p>
								</div>
							</div>
						);
					})}
				</div>
			</section>

			{/* Main Services - Content Based */}
			<section className='relative z-10 px-5 py-20 md:py-24'>
				<div className='mx-auto max-w-[1100px]'>
					<div className='mb-12 flex flex-wrap items-end justify-between gap-5'>
						<div>
							<div className='mb-4 flex items-center gap-2'>
								<span className='h-px w-5 bg-orange-500' />
								<span className='text-[10px] font-bold tracking-[3px] text-orange-500'>
									हमारे काम
								</span>
							</div>

							<h2 className='font-serif text-4xl font-bold text-[#f5eee5] md:text-5xl'>
								हम क्या{' '}
								<span className='italic text-orange-500'>करते हैं?</span>
							</h2>
						</div>

						<p className='max-w-[300px] text-xs leading-7 text-[#958779]'>
							आपके बिजनेस, दुकान और खास आयोजनों के लिए प्रिंटिंग एवं डिजाइनिंग
							की विभिन्न सुविधाएं।
						</p>
					</div>

					<div className='grid gap-5 md:grid-cols-2'>
						{services.map((service) => {
							const Icon = service.icon;

							return (
								<article
									key={service.id}
									className='group relative overflow-hidden rounded-3xl border border-[#38271b] bg-[#120f0b] p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-500/50 sm:p-8'
								>
									<div className='absolute -right-12 -top-12 h-40 w-40 rounded-full border border-orange-500/[0.06] transition duration-500 group-hover:scale-125' />

									<div className='relative'>
										<div className='mb-8 flex items-center justify-between'>
											<span className='font-serif text-lg text-orange-500'>
												/ {service.id}
											</span>

											<div className='flex h-12 w-12 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/[0.08] text-orange-500 transition group-hover:bg-orange-500 group-hover:text-white'>
												<Icon size={23} />
											</div>
										</div>

										<span className='text-[9px] font-bold tracking-[2px] text-orange-400'>
											{service.subtitle}
										</span>

										<h3 className='mt-3 font-serif text-2xl font-bold text-[#f5eee5]'>
											{service.title}
										</h3>

										<p className='mt-4 min-h-[72px] text-xs leading-7 text-[#a99a89]'>
											{service.description}
										</p>

										<div className='my-6 h-px bg-white/[0.06]' />

										<p className='mb-4 text-[9px] font-bold tracking-[2px] text-[#837668]'>
											हमारी सुविधाएं
										</p>

										<div className='grid gap-3 sm:grid-cols-2'>
											{service.features.map((feature) => (
												<div key={feature} className='flex items-start gap-2'>
													<CheckCircle2
														size={14}
														className='mt-0.5 shrink-0 text-orange-500'
													/>
													<span className='text-[11px] leading-5 text-[#c1b2a1]'>
														{feature}
													</span>
												</div>
											))}
										</div>

										<div className='mt-7 border-t border-white/[0.06] pt-5'>
											<ServiceEnquiry service={service.title} />
										</div>
									</div>
								</article>
							);
						})}
					</div>
				</div>
			</section>

			{/* Process */}
			<section className='relative z-10 border-y border-[#302218] bg-[#100d09] px-5 py-20'>
				<div className='mx-auto max-w-[1100px]'>
					<div className='mb-12 text-center'>
						<div className='mb-4 flex items-center justify-center gap-2'>
							<span className='h-px w-5 bg-orange-500' />
							<span className='text-[10px] font-bold tracking-[3px] text-orange-500'>
								हमारा काम करने का तरीका
							</span>
							<span className='h-px w-5 bg-orange-500' />
						</div>

						<h2 className='font-serif text-4xl font-bold text-[#f5eee5] md:text-5xl'>
							आपके आइडिया से{' '}
							<span className='italic text-orange-500'>तैयार प्रिंट तक।</span>
						</h2>

						<p className='mx-auto mt-4 max-w-[460px] text-xs leading-7 text-[#958779]'>
							आपकी जरूरत समझने से लेकर डिजाइन और प्रिंटिंग तक, हमारा प्रयास है
							कि पूरी प्रक्रिया आसान रहे।
						</p>
					</div>

					<div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
						{process.map((item) => {
							const Icon = item.icon;

							return (
								<div
									key={item.number}
									className='rounded-2xl border border-[#38271b] bg-[#15100b] p-6 transition hover:border-orange-500/40'
								>
									<div className='mb-8 flex items-center justify-between'>
										<span className='font-serif text-3xl text-orange-500'>
											{item.number}
										</span>
										<Icon size={23} className='text-[#b58b68]' />
									</div>

									<h3 className='font-serif text-xl font-bold text-[#f5eee5]'>
										{item.title}
									</h3>

									<p className='mt-3 text-xs leading-7 text-[#9e9081]'>
										{item.description}
									</p>
								</div>
							);
						})}
					</div>
				</div>
			</section>

			{/* Why Choose Us */}
			<section className='relative z-10 px-5 py-20'>
				<div className='mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center'>
					<div>
						<div className='mb-4 flex items-center gap-2'>
							<span className='h-px w-5 bg-orange-500' />
							<span className='text-[10px] font-bold tracking-[3px] text-orange-500'>
								हमें क्यों चुनें?
							</span>
						</div>

						<h2 className='font-serif text-4xl font-bold leading-tight text-[#f5eee5] md:text-5xl'>
							सिर्फ प्रिंटिंग नहीं।
							<br />
							<span className='italic text-orange-500'>
								आपके बिजनेस की पहचान।
							</span>
						</h2>

						<p className='mt-6 max-w-[470px] text-sm leading-8 text-[#a99a89]'>
							हम समझते हैं कि हर बैनर, डिजाइन और विज्ञापन आपके लिए खास होता है।
							इसलिए हमारा प्रयास रहता है कि आपकी जरूरत को समझकर उसके अनुसार
							आकर्षक डिजाइन और सही प्रिंटिंग समाधान तैयार किया जाए।
						</p>

						<button
							onClick={openWhatsApp}
							className='mt-8 inline-flex items-center gap-3 rounded-full border border-orange-500/40 px-6 py-3.5 text-xs font-bold text-orange-500 transition hover:bg-orange-600 hover:text-white'
						>
							अपने प्रोजेक्ट के बारे में बात करें
							<ArrowUpRight size={16} />
						</button>
					</div>

					<div className='grid grid-cols-2 gap-3'>
						{[
							{
								icon: Palette,
								title: 'क्रिएटिव डिजाइन',
								text: 'आपके विचारों के अनुसार आकर्षक डिजाइन।',
							},
							{
								icon: Printer,
								title: 'प्रिंटिंग समाधान',
								text: 'आपकी जरूरत के अनुसार प्रिंटिंग।',
							},
							{
								icon: MessageCircle,
								title: 'आसान संपर्क',
								text: 'WhatsApp के जरिए सीधे बातचीत।',
							},
							{
								icon: Layers,
								title: 'कई सुविधाएं',
								text: 'डिजाइनिंग, प्रिंटिंग और विज्ञापन।',
							},
						].map((item) => {
							const Icon = item.icon;

							return (
								<div
									key={item.title}
									className='rounded-2xl border border-[#38271b] bg-[#120f0b] p-5'
								>
									<Icon size={22} className='mb-6 text-orange-500' />

									<h3 className='font-serif text-lg font-bold text-[#f5eee5]'>
										{item.title}
									</h3>

									<p className='mt-2 text-[10px] leading-6 text-[#958779]'>
										{item.text}
									</p>
								</div>
							);
						})}
					</div>
				</div>
			</section>

			{/* CTA */}
		</main>
	);
}
