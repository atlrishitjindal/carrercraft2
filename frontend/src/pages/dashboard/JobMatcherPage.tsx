import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Briefcase, Loader2, Search } from 'lucide-react';
import axios from 'axios';

interface JobMatch {
    job_id: string;
    score: number;
    reason: string;
    // properties from MOCK_JOBS matching ID
    title?: string;
    company?: string;
    description?: string;
}

// Mock lookup helper (since we return IDs from AI but need details)
// In real app, we would join with DB or return full objects from AI/Service
const MOCK_JOBS_LOOKUP: Record<string, any> = {
    '1': { title: 'Senior React Developer', company: 'TechCorp', description: 'Looking for React expert with TypeScript...' },
    '2': { title: 'Full Stack Engineer', company: 'StartupX', description: 'Build full stack apps using MERN...' },
    '3': { title: 'Data Scientist', company: 'DataAI', description: 'Python, ML, and big data...' },
};

const JobMatcherPage = () => {
    const { session } = useAuth();
    const [matches, setMatches] = useState<JobMatch[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchMatches();
    }, []);

    const fetchMatches = async () => {
        if (!session) return;
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get('http://localhost:5000/api/jobs/matches', {
                headers: { Authorization: `Bearer ${session.access_token}` }
            });

            // Enrich with details
            const enrichedMatches = response.data.matches.map((m: any) => ({
                ...m,
                ...MOCK_JOBS_LOOKUP[m.job_id]
            }));

            setMatches(enrichedMatches);
        } catch (err: any) {
            console.error(err);
            setError('Failed to fetch job matches. Make sure you have uploaded a resume.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="border-b border-gray-200 dark:border-gray-700 pb-5 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 dark:text-gray-100">
                        Smart Job Matcher
                    </h1>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        AI-curated job opportunities based on your resume profile.
                    </p>
                </div>
                <button
                    onClick={fetchMatches}
                    disabled={loading}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 disabled:opacity-50"
                >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                    Refresh Matches
                </button>
            </div>

            {error && (
                <div className="p-4 bg-yellow-50 text-yellow-800 border border-yellow-200 rounded-md">
                    {error}
                </div>
            )}

            <div className="grid gap-4">
                {matches.length === 0 && !loading && !error && (
                    <div className="text-center py-12 text-muted-foreground bg-muted/20 rounded-lg">
                        No matches found yet. Upload a detailed resume to get started.
                    </div>
                )}

                {matches.map((match) => (
                    <div key={match.job_id} className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-xl font-semibold text-foreground">{match.title}</h3>
                                <p className="text-sm text-muted-foreground">{match.company}</p>
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                    {match.score}% Match
                                </span>
                            </div>
                        </div>
                        <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                            {match.description}
                        </p>
                        <div className="mt-4 p-3 bg-muted/50 rounded-md text-sm">
                            <span className="font-semibold">AI Insight: </span>
                            {match.reason}
                        </div>
                        <div className="mt-4 flex gap-3">
                            <button className="flex-1 bg-primary text-primary-foreground py-2 rounded-md text-sm font-medium hover:bg-primary/90">
                                Apply Now
                            </button>
                            <button className="px-4 py-2 border border-border rounded-md text-sm font-medium hover:bg-muted">
                                Save
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default JobMatcherPage;
