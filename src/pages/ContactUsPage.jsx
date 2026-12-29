import React, { useState } from 'react';
import {
	ArrowUpRight,
	ArrowRight,
	MapPin,
	Phone,
	MessageCircle,
	Clock3,
	CheckCircle2,
	Navigation,
	Printer,
} from 'lucide-react';

const WHATSAPP_NUMBER = '918871615700';

const SHOP_ADDRESS =
	'Yuvraj Advertising and Flex Printing, Kurud, Chhattisgarh, India';

const MAP_URL =
	'https://www.google.com/maps/place/Yuvraj+advertising+and+Flex+Printing/@20.8316899,81.7135127,17z/data=!3m1!4b1!4m6!3m5!1s0x3a2f335a31817e21:0xbbdd7045b54cd98d!8m2!3d20.8316899!4d81.7160876!16s%2Fg%2F11y3141sm4?entry=ttu';

const MAP_EMBED_URL =
	'https://maps.google.com/maps?q=20.8316899,81.7160876&z=17&output=embed';

const services = [
	'फ्लेक्स प्रिंटिंग',
	'बैनर एवं पोस्टर प्रिंटिंग',
	'शॉप बोर्ड एवं साइनबोर्ड',
	'शादी एवं इवेंट प्रिंटिंग',
	'ग्राफिक डिजाइनिंग',
	'कस्टम विज्ञापन',
	'अन्य आवश्यकताएं',
];

function SectionLabel({ children }) {
	return (
		<div className='mb-4 flex items-center gap-2'>
			<span className='h-px w-5 bg-orange-500' />
			<span className='text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
				{children}
			</span>
		</div>
	);
}

export default function ContactUsPage() {
	const [formData, setFormData] = useState({
		name: '',
		phone: '',
		service: '',
		message: '',
	});

	const [error, setError] = useState('');

	const handleChange = (e) => {
		const { name, value } = e.target;

		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));

		if (error) setError('');
	};

	const handleSubmit = (e) => {
		e.preventDefault();

		if (!formData.name.trim()) {
			setError('कृपया अपना नाम दर्ज करें।');
			return;
		}

		if (!/^[0-9+\s()-]{10,16}$/.test(formData.phone.trim())) {
			setError('कृपया सही मोबाइल नंबर दर्ज करें।');
			return;
		}

		if (!formData.service) {
			setError('कृपया अपनी पसंद की सेवा चुनें।');
			return;
		}

		if (!formData.message.trim()) {
			setError('कृपया अपनी जरूरत के बारे में बताएं।');
			return;
		}

		const whatsappMessage = `
नमस्ते युवराज एडवरटाइजिंग एंड फ्लेक्स प्रिंटिंग!

मुझे आपकी सेवाओं के बारे में जानकारी चाहिए।

नाम: ${formData.name}
मोबाइल नंबर: ${formData.phone}
सेवा: ${formData.service}

मेरी आवश्यकता:
${formData.message}

कृपया मुझसे संपर्क करें और अधिक जानकारी दें।

धन्यवाद!
		`.trim();

		const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
			whatsappMessage,
		)}`;

		window.open(whatsappURL, '_blank', 'noopener,noreferrer');
	};

	return (
		<main className='min-h-screen overflow-hidden bg-[#090806] font-sans text-[#e9dfd2] selection:bg-orange-500 selection:text-white'>
			<div className='pointer-events-none fixed inset-0 overflow-hidden'>
				<div className='absolute -left-40 top-40 h-96 w-96 rounded-full bg-orange-600/[0.04] blur-[120px]' />
				<div className='absolute -right-40 top-[600px] h-96 w-96 rounded-full bg-orange-600/[0.04] blur-[120px]' />
			</div>

			{/* संपर्क परिचय */}
			<section className='relative z-10 px-5 pb-12 pt-16 md:pb-16 md:pt-24'>
				<div className='mx-auto max-w-[1050px]'>
					<SectionLabel>आइए, जुड़ें</SectionLabel>

					<div className='grid gap-8 md:grid-cols-[1.4fr_0.6fr] md:items-end'>
						<div>
							<h1 className='max-w-[750px] font-serif text-5xl leading-[1.08] tracking-tight text-[#f5eee5] sm:text-6xl md:text-[72px]'>
								आइए, आपके
								<br />
								<span className='italic text-orange-500'>
									आइडिया को पहचान दें।
								</span>
							</h1>

							<p className='mt-7 max-w-[540px] text-sm leading-8 text-[#b8aa9a]'>
								आपको प्रिंटिंग करवानी है, कोई नया डिजाइन बनवाना है या कोई खास
								कार्यक्रम आने वाला है? हमें अपने आइडिया के बारे में बताएं। मिलकर
								कुछ ऐसा बनाते हैं जो आपके बिजनेस को एक अलग पहचान दे।
							</p>
						</div>

						<div className='border-l border-orange-500/30 pb-2 pl-6'>
							<Printer className='mb-4 text-orange-500' size={25} />
							<p className='font-serif text-xl leading-relaxed text-[#e9dfd2]'>
								आपका विचार।
								<br />
								हमारी रचनात्मकता।
								<br />
								<span className='italic text-orange-500'>
									शानदार प्रिंटिंग के साथ।
								</span>
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* संपर्क फॉर्म और जानकारी */}
			<section className='relative z-10 px-5 pb-20'>
				<div className='mx-auto grid max-w-[1050px] gap-6 lg:grid-cols-[1.35fr_0.85fr]'>
					{/* पूछताछ फॉर्म */}
					<div className='rounded-3xl border border-[#39271b] bg-[#120f0b] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.2)] sm:p-9'>
						<div className='mb-8 flex items-start justify-between gap-4'>
							<div>
								<SectionLabel>व्हाट्सऐप पूछताछ</SectionLabel>
								<h2 className='font-serif text-3xl text-[#f5eee5]'>
									हमें अपनी जरूरत बताएं।
								</h2>
								<p className='mt-3 text-xs leading-6 text-[#a99a89]'>
									नीचे दी गई जानकारी भरें। आपकी पूछताछ सीधे व्हाट्सऐप पर खुल
									जाएगी।
								</p>
							</div>

							<div className='hidden rounded-2xl border border-green-500/20 bg-green-500/[0.08] p-3 text-green-500 sm:block'>
								<MessageCircle size={24} />
							</div>
						</div>

						<form onSubmit={handleSubmit} className='space-y-5'>
							{/* नाम और मोबाइल नंबर */}
							<div className='grid gap-5 sm:grid-cols-2'>
								<div>
									<label
										htmlFor='name'
										className='mb-2 block text-[11px] font-semibold text-[#d7c9b9]'
									>
										आपका नाम <span className='text-orange-500'>*</span>
									</label>

									<input
										id='name'
										type='text'
										name='name'
										value={formData.name}
										onChange={handleChange}
										placeholder='अपना नाम लिखें'
										required
										maxLength={80}
										className='w-full rounded-xl border border-[#3b2b20] bg-[#0b0907] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-[#695d52] focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10'
									/>
								</div>

								<div>
									<label
										htmlFor='phone'
										className='mb-2 block text-[11px] font-semibold text-[#d7c9b9]'
									>
										मोबाइल नंबर <span className='text-orange-500'>*</span>
									</label>

									<input
										id='phone'
										type='tel'
										name='phone'
										value={formData.phone}
										onChange={handleChange}
										placeholder='+91 अपना नंबर लिखें'
										required
										maxLength={16}
										className='w-full rounded-xl border border-[#3b2b20] bg-[#0b0907] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-[#695d52] focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10'
									/>
								</div>
							</div>

							{/* सेवा */}
							<div>
								<label
									htmlFor='service'
									className='mb-2 block text-[11px] font-semibold text-[#d7c9b9]'
								>
									आप कौन-सी सेवा लेना चाहते हैं?{' '}
									<span className='text-orange-500'>*</span>
								</label>

								<select
									id='service'
									name='service'
									value={formData.service}
									onChange={handleChange}
									required
									className='w-full appearance-none rounded-xl border border-[#3b2b20] bg-[#0b0907] px-4 py-3.5 text-sm text-white outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10'
								>
									<option value='' className='bg-[#120f0b]'>
										सेवा चुनें
									</option>

									{services.map((service) => (
										<option
											key={service}
											value={service}
											className='bg-[#120f0b]'
										>
											{service}
										</option>
									))}
								</select>
							</div>

							{/* आवश्यकता */}
							<div>
								<label
									htmlFor='message'
									className='mb-2 block text-[11px] font-semibold text-[#d7c9b9]'
								>
									अपनी आवश्यकता के बारे में बताएं{' '}
									<span className='text-orange-500'>*</span>
								</label>

								<textarea
									id='message'
									name='message'
									rows={5}
									value={formData.message}
									onChange={handleChange}
									placeholder='प्रिंटिंग की जानकारी, साइज, संख्या, डिजाइन या कार्यक्रम से जुड़ी जानकारी लिखें...'
									required
									maxLength={1500}
									className='w-full resize-none rounded-xl border border-[#3b2b20] bg-[#0b0907] px-4 py-3.5 text-sm leading-7 text-white outline-none transition placeholder:text-[#695d52] focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10'
								/>

								<p className='mt-2 text-right text-[10px] text-[#74675b]'>
									{formData.message.length}/1500 अक्षर
								</p>
							</div>

							{error && (
								<p role='alert' className='text-xs text-red-400'>
									{error}
								</p>
							)}

							{/* सबमिट */}
							<button
								type='submit'
								className='group flex w-full items-center justify-center gap-3 rounded-xl bg-[#1fbd62] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#17a954] hover:shadow-[0_10px_30px_rgba(31,189,98,0.2)]'
							>
								<MessageCircle size={19} />
								व्हाट्सऐप पर पूछताछ भेजें
								<ArrowUpRight
									size={17}
									className='transition-transform group-hover:translate-x-1 group-hover:-translate-y-1'
								/>
							</button>

							<p className='text-center text-[10px] leading-5 text-[#786b5e]'>
								<CheckCircle2
									size={12}
									className='mr-1 inline text-green-500'
								/>
								आपका संदेश व्हाट्सऐप पर तैयार होगा। आप उसे जांचकर भेज सकते हैं।
							</p>
						</form>
					</div>

					{/* सीधे संपर्क करें */}
					<div className='flex flex-col gap-4'>
						<div className='rounded-3xl border border-[#39271b] bg-[#120f0b] p-7'>
							<SectionLabel>सीधे संपर्क करें</SectionLabel>

							<h3 className='mb-7 font-serif text-2xl text-[#f5eee5]'>
								हमसे संपर्क करना आसान है।
							</h3>

							<a
								href={`https://wa.me/${WHATSAPP_NUMBER}`}
								target='_blank'
								rel='noreferrer'
								className='group mb-5 flex items-center gap-4 rounded-2xl border border-green-500/20 bg-green-500/[0.06] p-4 transition hover:border-green-500/50'
							>
								<div className='rounded-xl bg-green-500/10 p-3 text-green-500'>
									<MessageCircle size={21} />
								</div>

								<div className='flex-1'>
									<p className='text-[10px] uppercase tracking-widest text-[#928577]'>
										व्हाट्सऐप
									</p>
									<p className='mt-1 text-sm font-semibold text-white'>
										+91 88716 15700
									</p>
								</div>

								<ArrowUpRight
									size={17}
									className='text-green-500 transition group-hover:translate-x-1'
								/>
							</a>

							<a
								href='tel:+918871615700'
								className='group flex items-center gap-4 rounded-2xl border border-[#3b2b20] p-4 transition hover:border-orange-500/50'
							>
								<div className='rounded-xl bg-orange-500/10 p-3 text-orange-500'>
									<Phone size={21} />
								</div>

								<div className='flex-1'>
									<p className='text-[10px] uppercase tracking-widest text-[#928577]'>
										फोन करें
									</p>
									<p className='mt-1 text-sm font-semibold text-white'>
										+91 88716 15700
									</p>
								</div>

								<ArrowUpRight
									size={17}
									className='text-orange-500 transition group-hover:translate-x-1'
								/>
							</a>
						</div>

						{/* बिजनेस संदेश */}
						<div className='relative flex-1 overflow-hidden rounded-3xl border border-orange-500/20 bg-gradient-to-br from-[#21150d] to-[#100d09] p-7'>
							<div className='absolute -right-8 -top-8 h-36 w-36 rounded-full border border-orange-500/10' />
							<div className='absolute -right-2 -top-2 h-24 w-24 rounded-full border border-orange-500/10' />

							<div className='relative'>
								<Printer className='mb-7 text-orange-500' size={27} />

								<p className='mb-3 text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
									आपके नए काम की शुरुआत यहां से
								</p>

								<h3 className='font-serif text-3xl leading-tight text-[#f5eee5]'>
									एक छोटे से आइडिया से लेकर
									<span className='italic text-orange-500'> खास पहचान तक।</span>
								</h3>

								<p className='mt-5 text-xs leading-7 text-[#b3a18e]'>
									चाहे बिजनेस बैनर हो, दुकान का बोर्ड हो या कोई खास कार्यक्रम,
									आइए आपके संदेश को आकर्षक और यादगार बनाएं।
								</p>

								<a
									href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
										'नमस्ते! मुझे एक नए विज्ञापन या प्रिंटिंग प्रोजेक्ट के बारे में बात करनी है।',
									)}`}
									target='_blank'
									rel='noreferrer'
									className='mt-7 inline-flex items-center gap-2 text-xs font-bold text-orange-500 transition hover:text-orange-300'
								>
									बातचीत शुरू करें <ArrowRight size={15} />
								</a>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* दुकान का पता */}
			<section className='relative z-10 border-y border-[#302218] bg-[#100d09] px-5 py-20'>
				<div className='mx-auto max-w-[1050px]'>
					<div className='mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end'>
						<div>
							<SectionLabel>हमारी दुकान पर आएं</SectionLabel>

							<h2 className='font-serif text-4xl text-[#f5eee5] md:text-5xl'>
								आइए, हमसे <span className='italic text-orange-500'>मिलें।</span>
							</h2>

							<p className='mt-4 max-w-[460px] text-xs leading-7 text-[#a99a89]'>
								कोई डिजाइन बनवाना है या प्रिंटिंग से जुड़ी जानकारी चाहिए? हमारी
								दुकान पर आएं और अपनी जरूरत के बारे में सीधे बात करें।
							</p>
						</div>

						<a
							href={MAP_URL}
							target='_blank'
							rel='noreferrer'
							className='inline-flex w-fit items-center gap-2 rounded-full border border-orange-500/40 px-5 py-3 text-xs font-semibold text-orange-500 transition hover:bg-orange-500 hover:text-white'
						>
							<Navigation size={15} />
							रास्ता देखें
							<ArrowUpRight size={14} />
						</a>
					</div>

					<div className='grid overflow-hidden rounded-3xl border border-[#39271b] bg-[#17120d] lg:grid-cols-[1.25fr_0.75fr]'>
						{/* Google Map */}
						<div className='relative min-h-[320px] bg-[#201a14] sm:min-h-[430px]'>
							<iframe
								title='युवराज एडवरटाइजिंग एंड फ्लेक्स प्रिंटिंग दुकान का स्थान'
								src={MAP_EMBED_URL}
								width='100%'
								height='100%'
								style={{
									border: 0,
									position: 'absolute',
									inset: 0,
									filter: 'grayscale(0.75) contrast(1.05)',
								}}
								loading='lazy'
								referrerPolicy='no-referrer-when-downgrade'
								allowFullScreen
							/>

							<div className='pointer-events-none absolute bottom-4 left-4 rounded-xl border border-white/10 bg-[#100d09]/95 px-4 py-3 shadow-xl backdrop-blur'>
								<div className='flex items-center gap-2'>
									<MapPin size={16} className='text-orange-500' />
									<span className='text-xs font-semibold text-white'>
										Yuvraj Advertising & Flex Printing
									</span>
								</div>
								<p className='mt-1 pl-6 text-[10px] text-[#aa9a89]'>
									कुरूद, छत्तीसगढ़
								</p>
							</div>
						</div>

						{/* पता एवं जानकारी */}
						<div className='flex flex-col justify-center p-7 sm:p-9'>
							<div className='mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-orange-500'>
								<MapPin size={23} />
							</div>

							<p className='mb-3 text-[10px] font-bold uppercase tracking-[2px] text-orange-500'>
								हमारा पता
							</p>

							<h3 className='font-serif text-2xl leading-snug text-[#f5eee5]'>
								Yuvraj Advertising
								<br />& Flex Printing
							</h3>

							<p className='mt-5 text-sm leading-7 text-[#b9aa98]'>
								कुरूद,
								<br />
								छत्तीसगढ़, भारत।
							</p>

							<div className='my-7 h-px bg-white/[0.07]' />

							<div className='flex items-start gap-3'>
								<Clock3 className='mt-0.5 shrink-0 text-orange-500' size={18} />
								<div>
									<p className='text-xs font-semibold text-white'>
										दुकान पर आने का विचार है?
									</p>
									<p className='mt-1 text-[11px] leading-6 text-[#958677]'>
										दुकान आने से पहले उपलब्धता की पुष्टि के लिए व्हाट्सऐप पर
										संपर्क करें।
									</p>
								</div>
							</div>

							<a
								href={MAP_URL}
								target='_blank'
								rel='noreferrer'
								className='mt-8 flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-4 text-xs font-bold text-white transition hover:bg-orange-500'
							>
								गूगल मैप्स पर देखें
								<ArrowUpRight size={16} />
							</a>
						</div>
					</div>
				</div>
			</section>

			{/* अंतिम संपर्क */}
			<section className='relative z-10 px-5 py-20'>
				<div className='mx-auto max-w-[1050px] overflow-hidden rounded-3xl border border-orange-500/20 bg-gradient-to-br from-[#21150d] to-[#110d09] px-7 py-14 text-center sm:px-12'>
					<SectionLabel>आइए, कुछ खास बनाएं</SectionLabel>

					<h2 className='mx-auto max-w-[650px] font-serif text-4xl leading-tight text-[#f5eee5] md:text-5xl'>
						हर शानदार पहचान
						<span className='italic text-orange-500'>
							{' '}
							एक अच्छी बातचीत से शुरू होती है।
						</span>
					</h2>

					<p className='mx-auto mt-5 max-w-[460px] text-xs leading-7 text-[#aa9a89]'>
						अपने आइडिया हमारे साथ साझा करें। मिलकर आपके विज्ञापन और प्रिंटिंग से
						जुड़े विचारों को हकीकत में बदलते हैं।
					</p>

					<a
						href={`https://wa.me/${WHATSAPP_NUMBER}`}
						target='_blank'
						rel='noreferrer'
						className='mt-8 inline-flex items-center gap-3 rounded-full bg-orange-600 px-7 py-4 text-xs font-bold text-white transition hover:-translate-y-1 hover:bg-orange-500'
					>
						<MessageCircle size={17} />
						व्हाट्सऐप पर बात करें
						<ArrowUpRight size={16} />
					</a>
				</div>
			</section>
		</main>
	);
}
