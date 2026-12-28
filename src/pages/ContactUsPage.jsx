import React, { useState } from 'react';
import {
	ArrowUpRight,
	ArrowRight,
	MapPin,
	Phone,
	MessageCircle,
	Clock3,
	Send,
	CheckCircle2,
	Navigation,
	Printer,
	Menu,
	X,
	Instagram,
} from 'lucide-react';
import Wrapper from '../components/Wrapper';

const WHATSAPP_NUMBER = '918871615700';

const SHOP_ADDRESS =
	'Yuvraj Advertising and Flex Printing, Kurud, Chhattisgarh, India';

const MAP_URL =
	'https://www.google.com/maps/place/Yuvraj+advertising+and+Flex+Printing/@20.8316899,81.7135127,17z/data=!3m1!4b1!4m6!3m5!1s0x3a2f335a31817e21:0xbbdd7045b54cd98d!8m2!3d20.8316899!4d81.7160876!16s%2Fg%2F11y3141sm4?entry=ttu';

const MAP_EMBED_URL =
	'https://maps.google.com/maps?q=20.8316899,81.7160876&z=17&output=embed';

const services = [
	'Flex Printing',
	'Banner & Poster Printing',
	'Shop Board & Signage',
	'Wedding & Event Printing',
	'Graphic Designing',
	'Custom Advertising',
	'Other Requirements',
];

function BrandLogo() {
	return (
		<a href='/' className='flex items-center gap-3'>
			<div className='flex h-12 w-12 items-center justify-center rounded-xl border border-orange-500/30 bg-white text-black'>
				<div className='text-center leading-none'>
					<span className='block font-serif text-3xl font-black'>Y</span>
					<span className='text-[7px] font-black tracking-wider'>
						ADVERTISING
					</span>
				</div>
			</div>

			<div>
				<p className='font-serif text-lg tracking-[1.5px] text-white'>YUVRAJ</p>
				<p className='text-[9px] font-semibold tracking-[2px] text-orange-500'>
					ADVERTISING & FLEX
				</p>
			</div>
		</a>
	);
}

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
	const [menuOpen, setMenuOpen] = useState(false);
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
			setError('Please enter your name.');
			return;
		}

		if (!/^[0-9+\s()-]{10,16}$/.test(formData.phone.trim())) {
			setError('Please enter a valid contact number.');
			return;
		}

		if (!formData.service) {
			setError('Please select a service.');
			return;
		}

		if (!formData.message.trim()) {
			setError('Please tell us a little about your requirement.');
			return;
		}

		const whatsappMessage = `
Hello Yuvraj Advertising & Flex Printing!

I would like to enquire about your services.

Name: ${formData.name}
Phone: ${formData.phone}
Service: ${formData.service}

My Requirement:
${formData.message}

Please contact me with more details.

Thank you!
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
			<section className='relative z-10 px-5 pb-12 pt-16 md:pb-16 md:pt-24'>
				<div className='mx-auto max-w-[1050px]'>
					<SectionLabel>LET'S CONNECT</SectionLabel>

					<div className='grid gap-8 md:grid-cols-[1.4fr_0.6fr] md:items-end'>
						<div>
							<h1 className='max-w-[750px] font-serif text-5xl leading-[1.08] tracking-tight text-[#f5eee5] sm:text-6xl md:text-[72px]'>
								Let's Make Your
								<br />
								<span className='italic text-orange-500'>Ideas Visible.</span>
							</h1>

							<p className='mt-7 max-w-[540px] text-sm leading-8 text-[#b8aa9a]'>
								Have a printing requirement, a creative idea or an upcoming
								event? We'd love to hear about it. Tell us what you need, and
								let's create something that makes your brand stand out.
							</p>
						</div>

						<div className='border-l border-orange-500/30 pb-2 pl-6'>
							<Printer className='mb-4 text-orange-500' size={25} />
							<p className='font-serif text-xl leading-relaxed text-[#e9dfd2]'>
								Your vision.
								<br />
								Our creativity.
								<br />
								<span className='italic text-orange-500'>
									Printed with purpose.
								</span>
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Contact form + quick information */}
			<section className='relative z-10 px-5 pb-20'>
				<div className='mx-auto grid max-w-[1050px] gap-6 lg:grid-cols-[1.35fr_0.85fr]'>
					{/* Enquiry form */}
					<div className='rounded-3xl border border-[#39271b] bg-[#120f0b] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.2)] sm:p-9'>
						<div className='mb-8 flex items-start justify-between gap-4'>
							<div>
								<SectionLabel>WHATSAPP ENQUIRY</SectionLabel>
								<h2 className='font-serif text-3xl text-[#f5eee5]'>
									Tell Us What You Need.
								</h2>
								<p className='mt-3 text-xs leading-6 text-[#a99a89]'>
									Fill in the details below. Your enquiry will open directly in
									WhatsApp.
								</p>
							</div>

							<div className='hidden rounded-2xl border border-green-500/20 bg-green-500/[0.08] p-3 text-green-500 sm:block'>
								<MessageCircle size={24} />
							</div>
						</div>

						<form onSubmit={handleSubmit} className='space-y-5'>
							{/* Name and phone */}
							<div className='grid gap-5 sm:grid-cols-2'>
								<div>
									<label
										htmlFor='name'
										className='mb-2 block text-[11px] font-semibold text-[#d7c9b9]'
									>
										Your Name <span className='text-orange-500'>*</span>
									</label>

									<input
										id='name'
										type='text'
										name='name'
										value={formData.name}
										onChange={handleChange}
										placeholder='Enter your name'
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
										Phone Number <span className='text-orange-500'>*</span>
									</label>

									<input
										id='phone'
										type='tel'
										name='phone'
										value={formData.phone}
										onChange={handleChange}
										placeholder='+91 Your number'
										required
										maxLength={16}
										className='w-full rounded-xl border border-[#3b2b20] bg-[#0b0907] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-[#695d52] focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10'
									/>
								</div>
							</div>

							{/* Service */}
							<div>
								<label
									htmlFor='service'
									className='mb-2 block text-[11px] font-semibold text-[#d7c9b9]'
								>
									What Service Are You Looking For?{' '}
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
										Select a service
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

							{/* Message */}
							<div>
								<label
									htmlFor='message'
									className='mb-2 block text-[11px] font-semibold text-[#d7c9b9]'
								>
									Tell Us About Your Requirement{' '}
									<span className='text-orange-500'>*</span>
								</label>

								<textarea
									id='message'
									name='message'
									rows={5}
									value={formData.message}
									onChange={handleChange}
									placeholder='Describe your printing requirements, size, quantity, design ideas or event details...'
									required
									maxLength={1500}
									className='w-full resize-none rounded-xl border border-[#3b2b20] bg-[#0b0907] px-4 py-3.5 text-sm leading-7 text-white outline-none transition placeholder:text-[#695d52] focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10'
								/>

								<p className='mt-2 text-right text-[10px] text-[#74675b]'>
									{formData.message.length}/1500 characters
								</p>
							</div>

							{error && (
								<p role='alert' className='text-xs text-red-400'>
									{error}
								</p>
							)}

							{/* Submit */}
							<button
								type='submit'
								className='group flex w-full items-center justify-center gap-3 rounded-xl bg-[#1fbd62] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#17a954] hover:shadow-[0_10px_30px_rgba(31,189,98,0.2)]'
							>
								<MessageCircle size={19} />
								Send Enquiry on WhatsApp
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
								Your message will be prepared in WhatsApp. You can review and
								send it there.
							</p>
						</form>
					</div>

					{/* Quick contact */}
					<div className='flex flex-col gap-4'>
						<div className='rounded-3xl border border-[#39271b] bg-[#120f0b] p-7'>
							<SectionLabel>DIRECT CONTACT</SectionLabel>

							<h3 className='mb-7 font-serif text-2xl text-[#f5eee5]'>
								We're Just a Message Away.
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
										WhatsApp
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
										Call Us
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

						{/* Business message */}
						<div className='relative flex-1 overflow-hidden rounded-3xl border border-orange-500/20 bg-gradient-to-br from-[#21150d] to-[#100d09] p-7'>
							<div className='absolute -right-8 -top-8 h-36 w-36 rounded-full border border-orange-500/10' />
							<div className='absolute -right-2 -top-2 h-24 w-24 rounded-full border border-orange-500/10' />

							<div className='relative'>
								<Printer className='mb-7 text-orange-500' size={27} />

								<p className='mb-3 text-[10px] font-bold uppercase tracking-[3px] text-orange-500'>
									YOUR NEXT PROJECT STARTS HERE
								</p>

								<h3 className='font-serif text-3xl leading-tight text-[#f5eee5]'>
									From a Simple Idea to a
									<span className='italic text-orange-500'>
										{' '}
										Standout Impression.
									</span>
								</h3>

								<p className='mt-5 text-xs leading-7 text-[#b3a18e]'>
									Whether it's a business banner, a shop display or a special
									event, let's make your message impossible to ignore.
								</p>

								<a
									href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
										'Hello! I would like to discuss a new advertising or printing project.',
									)}`}
									target='_blank'
									rel='noreferrer'
									className='mt-7 inline-flex items-center gap-2 text-xs font-bold text-orange-500 transition hover:text-orange-300'
								>
									Start a conversation <ArrowRight size={15} />
								</a>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Shop location */}
			<section className='relative z-10 border-y border-[#302218] bg-[#100d09] px-5 py-20'>
				<div className='mx-auto max-w-[1050px]'>
					<div className='mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end'>
						<div>
							<SectionLabel>VISIT OUR SHOP</SectionLabel>

							<h2 className='font-serif text-4xl text-[#f5eee5] md:text-5xl'>
								Come Find <span className='italic text-orange-500'>Us.</span>
							</h2>

							<p className='mt-4 max-w-[460px] text-xs leading-7 text-[#a99a89]'>
								Have a design in mind? Visit our shop to discuss your printing
								and advertising requirements in person.
							</p>
						</div>

						<a
							href={MAP_URL}
							target='_blank'
							rel='noreferrer'
							className='inline-flex w-fit items-center gap-2 rounded-full border border-orange-500/40 px-5 py-3 text-xs font-semibold text-orange-500 transition hover:bg-orange-500 hover:text-white'
						>
							<Navigation size={15} />
							Get Directions
							<ArrowUpRight size={14} />
						</a>
					</div>

					<div className='grid overflow-hidden rounded-3xl border border-[#39271b] bg-[#17120d] lg:grid-cols-[1.25fr_0.75fr]'>
						{/* Google Map */}
						<div className='relative min-h-[320px] bg-[#201a14] sm:min-h-[430px]'>
							<iframe
								title='Yuvraj Advertising and Flex Printing shop location'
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
									Kurud, Chhattisgarh
								</p>
							</div>
						</div>

						{/* Address details */}
						<div className='flex flex-col justify-center p-7 sm:p-9'>
							<div className='mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-orange-500'>
								<MapPin size={23} />
							</div>

							<p className='mb-3 text-[10px] font-bold uppercase tracking-[2px] text-orange-500'>
								OUR LOCATION
							</p>

							<h3 className='font-serif text-2xl leading-snug text-[#f5eee5]'>
								Yuvraj Advertising
								<br />& Flex Printing
							</h3>

							<p className='mt-5 text-sm leading-7 text-[#b9aa98]'>
								Kurud,
								<br />
								Chhattisgarh, India.
							</p>

							<div className='my-7 h-px bg-white/[0.07]' />

							<div className='flex items-start gap-3'>
								<Clock3 className='mt-0.5 shrink-0 text-orange-500' size={18} />
								<div>
									<p className='text-xs font-semibold text-white'>
										Planning a visit?
									</p>
									<p className='mt-1 text-[11px] leading-6 text-[#958677]'>
										Contact us on WhatsApp to confirm shop availability before
										visiting.
									</p>
								</div>
							</div>

							<a
								href={MAP_URL}
								target='_blank'
								rel='noreferrer'
								className='mt-8 flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-4 text-xs font-bold text-white transition hover:bg-orange-500'
							>
								Open in Google Maps
								<ArrowUpRight size={16} />
							</a>
						</div>
					</div>
				</div>
			</section>

			{/* Final CTA */}
			<section className='relative z-10 px-5 py-20'>
				<div className='mx-auto max-w-[1050px] overflow-hidden rounded-3xl border border-orange-500/20 bg-gradient-to-br from-[#21150d] to-[#110d09] px-7 py-14 text-center sm:px-12'>
					<SectionLabel>LET'S CREATE SOMETHING</SectionLabel>

					<h2 className='mx-auto max-w-[650px] font-serif text-4xl leading-tight text-[#f5eee5] md:text-5xl'>
						Every Great Impression
						<span className='italic text-orange-500'>
							{' '}
							Starts with a Conversation.
						</span>
					</h2>

					<p className='mx-auto mt-5 max-w-[460px] text-xs leading-7 text-[#aa9a89]'>
						Share your ideas with us. Let's work together to bring your
						advertising and printing vision to life.
					</p>

					<a
						href={`https://wa.me/${WHATSAPP_NUMBER}`}
						target='_blank'
						rel='noreferrer'
						className='mt-8 inline-flex items-center gap-3 rounded-full bg-orange-600 px-7 py-4 text-xs font-bold text-white transition hover:-translate-y-1 hover:bg-orange-500'
					>
						<MessageCircle size={17} />
						Talk to Us on WhatsApp
						<ArrowUpRight size={16} />
					</a>
				</div>
			</section>
		</main>
	);
}
