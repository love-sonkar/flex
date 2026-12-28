export default function Wrapper({ children }) {
	return (
		<div className='bg-[#090806]'>
			<div
				className='mx-auto w-full max-w-[1200px]'
				style={{ margin: '0 auto' }}
			>
				{children}
			</div>
		</div>
	);
}
