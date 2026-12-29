import { Link } from 'react-router-dom';
import { ArrowLeft, Home, SearchX } from 'lucide-react';

export default function NotFoundPage() {
	return (
		<section className='flex min-h-[75vh] items-center justify-center bg-[#090909] px-5 py-20'>
			<div className='mx-auto max-w-xl text-center'>
				<div className='mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10'>
					<SearchX size={38} className='text-orange-500' />
				</div>

				<p className='mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-orange-500'>
					Error 404
				</p>

				<h1 className='font-serif text-4xl font-bold text-[#f5f0e9] sm:text-6xl'>
					पेज नहीं मिला!
				</h1>

				<p className='mx-auto mt-5 max-w-md text-sm leading-7 text-[#a39a90] sm:text-base'>
					माफ़ कीजिए, आप जिस पेज को ढूंढ रहे हैं वह उपलब्ध नहीं है या उसका लिंक
					बदल दिया गया है।
				</p>

				<div className='mt-9 flex flex-wrap justify-center gap-3'>
					<Link
						to='/'
						className='inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-500'
					>
						<Home size={17} />
						होम पेज पर जाएं
					</Link>

					<button
						type='button'
						onClick={() => window.history.back()}
						className='inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-[#e8e0d6] transition hover:border-orange-500/50 hover:text-orange-500'
					>
						<ArrowLeft size={17} />
						पिछले पेज पर जाएं
					</button>
				</div>
			</div>
		</section>
	);
}
