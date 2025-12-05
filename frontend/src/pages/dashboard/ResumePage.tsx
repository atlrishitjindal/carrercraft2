import ResumeUpload from '@/components/ResumeUpload';

const ResumePage = () => {
    return (
        <div className="space-y-6">
            <div className="border-b border-gray-200 dark:border-gray-700 pb-5">
                <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 dark:text-gray-100">
                    AI Resume Builder
                </h1>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Upload your resume to get instant AI feedback, score, and skill recommendations.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <div className="md:col-span-2">
                    <ResumeUpload />
                </div>

                {/* Future: Analysis Results will go here */}
            </div>
        </div>
    );
};

export default ResumePage;
