import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const PricingPage = () => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center">
                <h2 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 sm:text-4xl">
                    Simple, transparent pricing
                </h2>
                <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
                    Choose the plan that's right for your career journey.
                </p>
            </div>

            <div className="mt-12 space-y-4 sm:mt-16 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-6 lg:max-w-4xl lg:mx-auto xl:max-w-none xl:mx-0 xl:grid-cols-3">
                {/* Free Plan */}
                <div className="border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-800">
                    <div className="p-6">
                        <h2 className="text-lg leading-6 font-medium text-gray-900 dark:text-gray-100">Basic</h2>
                        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">For getting started.</p>
                        <p className="mt-8">
                            <span className="text-4xl font-extrabold text-gray-900 dark:text-gray-100">$0</span>
                            <span className="text-base font-medium text-gray-500 dark:text-gray-400">/mo</span>
                        </p>
                        <Link
                            to="/signup"
                            className="mt-8 block w-full bg-primary border border-transparent rounded-md py-2 text-sm font-semibold text-white text-center hover:bg-primary/90"
                        >
                            Sign up for free
                        </Link>
                    </div>
                    <div className="pt-6 pb-8 px-6">
                        <h3 className="text-xs font-medium text-gray-900 dark:text-gray-100 tracking-wide uppercase">What's included</h3>
                        <ul role="list" className="mt-6 space-y-4">
                            <li className="flex space-x-3">
                                <Check className="flex-shrink-0 h-5 w-5 text-green-500" />
                                <span className="text-sm text-gray-500 dark:text-gray-400">3 Resume Uploads</span>
                            </li>
                            <li className="flex space-x-3">
                                <Check className="flex-shrink-0 h-5 w-5 text-green-500" />
                                <span className="text-sm text-gray-500 dark:text-gray-400">Basic Global Job Search</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Pro Plan */}
                <div className="border border-primary rounded-lg shadow-md divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-800 relative">
                    <div className="absolute top-0 right-0 -mt-3 -mr-3 px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full">
                        Popular
                    </div>
                    <div className="p-6">
                        <h2 className="text-lg leading-6 font-medium text-gray-900 dark:text-gray-100">Pro</h2>
                        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">For serious job seekers.</p>
                        <p className="mt-8">
                            <span className="text-4xl font-extrabold text-gray-900 dark:text-gray-100">$29</span>
                            <span className="text-base font-medium text-gray-500 dark:text-gray-400">/mo</span>
                        </p>
                        <button
                            className="mt-8 block w-full bg-primary border border-transparent rounded-md py-2 text-sm font-semibold text-white text-center hover:bg-primary/90"
                        >
                            Get started
                        </button>
                    </div>
                    <div className="pt-6 pb-8 px-6">
                        <h3 className="text-xs font-medium text-gray-900 dark:text-gray-100 tracking-wide uppercase">What's included</h3>
                        <ul role="list" className="mt-6 space-y-4">
                            <li className="flex space-x-3">
                                <Check className="flex-shrink-0 h-5 w-5 text-green-500" />
                                <span className="text-sm text-gray-500 dark:text-gray-400">Unlimited AI Resume Analysis</span>
                            </li>
                            <li className="flex space-x-3">
                                <Check className="flex-shrink-0 h-5 w-5 text-green-500" />
                                <span className="text-sm text-gray-500 dark:text-gray-400">Advanced Job Matching</span>
                            </li>
                            <li className="flex space-x-3">
                                <Check className="flex-shrink-0 h-5 w-5 text-green-500" />
                                <span className="text-sm text-gray-500 dark:text-gray-400">Cover Letter Generator</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PricingPage;
