import { ArrowUpRight, MessageCircle, MapPin, Printer } from 'lucide-react';

const WHATSAPP_NUMBER = '918871615700';

export default function AboutUsIntro() {
	const message = encodeURIComponent(
		'नमस्ते युवराज जी, मुझे आपकी प्रिंटिंग सेवाओं के बारे में जानकारी चाहिए।',
	);

	return (
		<section
			id='about'
			className='relative overflow-hidden bg-[#090806] px-5 py-16 sm:py-20 mt-8'
		>
			<div className='mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16'>
				{/* Personal photograph */}
				<div className='relative mx-auto w-full max-w-[390px] md:mx-0'>
					<div className='absolute -left-4 -top-4 h-full w-full rounded-2xl border border-orange-500/30' />

					<div className='relative overflow-hidden rounded-2xl border border-white/10 bg-[#17120d]'>
						<img
							src='/images/me.webp'
							alt='युवराज सोनकर अपनी फ्लेक्स प्रिंटिंग मशीन के साथ'
							className='aspect-[4/5] w-full object-cover'
						/>

						<div className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-6 pt-20'>
							<p className='font-serif text-2xl font-bold text-white'>
								युवराज सोनकर
							</p>
							<p className='mt-1 text-[10px] font-semibold tracking-[1px] text-orange-400'>
								डिजाइनिंग एवं प्रिंटिंग
							</p>
						</div>
					</div>

					<div className='absolute -bottom-5 -right-3 flex items-center gap-3 rounded-xl border border-[#49301d] bg-[#17110c] px-4 py-3 shadow-xl'>
						<Printer size={20} className='text-orange-500' />
						<span className='text-xs font-semibold text-[#f5eee5]'>
							डिजाइन से प्रिंट तक
						</span>
					</div>
				</div>

				{/* Hindi introduction */}
				<div className='md:py-8'>
					<div className='mb-5 flex items-center gap-2'>
						<span className='h-px w-6 bg-orange-500' />
						<span className='text-[10px] font-bold tracking-[2px] text-orange-500'>
							मेरे बारे में
						</span>
					</div>

					<h2 className='font-serif text-3xl font-bold leading-tight text-[#f5eee5] sm:text-4xl md:text-5xl'>
						हर डिजाइन के पीछे
						<br />
						<span className='italic text-orange-500'>एक नई सोच।</span>
					</h2>

					<p className='mt-6 max-w-[490px] text-sm leading-8 text-[#b8aa9a]'>
						नमस्ते! मैं <strong className='text-[#f5eee5]'>युवराज सोनकर</strong>
						, कुरूद में{' '}
						<strong className='text-[#f5eee5]'>
							Yuvraj Advertising & Flex Printing
						</strong>{' '}
						के नाम से अपनी प्रिंटिंग शॉप चलाता हूँ।
					</p>

					<p className='mt-4 max-w-[490px] text-sm leading-8 text-[#b8aa9a]'>
						मैं फ्लेक्स बैनर, पोस्टर, पम्पलेट, स्टिकर और विज्ञापन से जुड़ी सभी
						तरह की डिजाइनिंग एवं प्रिंटिंग का काम करता हूँ। आपके विचारों को
						आकर्षक डिजाइन और शानदार प्रिंट के रूप में तैयार करना ही मेरा प्रयास
						है।
					</p>

					<div className='mt-7 flex flex-wrap items-center gap-5'>
						<a
							href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
							target='_blank'
							rel='noreferrer'
							className='inline-flex items-center gap-2 rounded-full bg-orange-600 px-5 py-3 text-xs font-bold text-white transition hover:bg-orange-500'
						>
							<MessageCircle size={15} />
							संपर्क करें
							<ArrowUpRight size={14} />
						</a>

						<div className='flex items-center gap-2 text-xs text-[#a99b8b]'>
							<MapPin size={15} className='text-orange-500' />
							कुरूद, छत्तीसगढ़
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
