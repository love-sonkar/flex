import { createHashRouter, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Layout from './pages/Layout';
import AboutUsPage from './pages/AboutUsPage';
import ContactUsPage from './pages/ContactUsPage';
import OurWorkPage from './pages/OurWorkPage';
import ServicesPage from './pages/ServicesPage';
import Wrapper from './components/Wrapper';

const RouteMismatchWrapper = () => {
	return <Navigate to='/' />;
};

const Routes = createHashRouter([
	{
		path: '/',
		element: <Layout />,
		children: [
			{
				index: true,
				element: <LandingPage />,
			},
			{
				path: 'about',
				element: (
					<Wrapper>
						<AboutUsPage />
					</Wrapper>
				),
			},
			{
				path: 'work',
				element: (
					<Wrapper>
						<OurWorkPage />,
					</Wrapper>
				),
			},
			{
				path: 'services',

				element: (
					<Wrapper>
						<ServicesPage />,
					</Wrapper>
				),
			},
			{
				path: 'contact',
				element: <ContactUsPage />,
			},
		],
	},
	{
		path: '*',
		element: <RouteMismatchWrapper />,
	},
]);

export default Routes;
