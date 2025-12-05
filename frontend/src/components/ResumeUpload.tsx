import { useState, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
// import { supabase } from '@/lib/supabase'; // Unused
import { Upload, FileText, X, AlertCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import axios from 'axios';

const ResumeUpload = () => {
    const { session } = useAuth();
    const [dragActive, setDragActive] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = (file: File) => {
        const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        if (validTypes.includes(file.type)) {
            setFile(file);
            setError(null);
        } else {
            setError('Please upload a valid PDF or DOCX file.');
        }
    };

    const handleSubmit = async () => {
        if (!file || !session) return;
        setLoading(true);
        setError(null);

        const formData = new FormData();
        formData.append('resume', file);

        try {
            // NOTE: Using direct API call to our backend instead of Supabase client directly
            // because we want to trigger server-side parsing/processing logic immediately.
            // Alternatively, we could upload via Supabase Client and then trigger a function.
            // But standard SaaS pattern often uses API for control.

            const response = await axios.post('http://localhost:5000/api/resume/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${session.access_token}`
                }
            });

            console.log('Upload success:', response.data);
            setSuccess(true);
            setFile(null);
        } catch (err: any) {
            console.error('Upload Error:', err);
            setError(err.response?.data?.error || err.message || 'Upload failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-xl mx-auto">
            <div className="bg-card border border-border rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    Upload Resume
                </h2>

                {success && (
                    <div className="mb-4 p-3 bg-green-50 text-green-700 border border-green-200 rounded-md">
                        Resume uploaded successfully!
                    </div>
                )}

                {error && (
                    <div className="mb-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded-md flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        {error}
                    </div>
                )}

                {!file ? (
                    <div
                        className={cn(
                            "border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer",
                            dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                        )}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        onClick={() => inputRef.current?.click()}
                    >
                        <input
                            ref={inputRef}
                            type="file"
                            className="hidden"
                            accept=".pdf,.doc,.docx"
                            onChange={handleChange}
                        />
                        <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                        <p className="font-medium">Click to upload or drag and drop</p>
                        <p className="text-sm text-muted-foreground mt-1">PDF or DOCX (MAX. 5MB)</p>
                    </div>
                ) : (
                    <div className="bg-muted/50 rounded-lg p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white dark:bg-gray-700 rounded-md border border-border">
                                <FileText className="w-6 h-6 text-primary" />
                            </div>
                            <div className="text-sm">
                                <p className="font-medium text-foreground max-w-[200px] truncate">{file.name}</p>
                                <p className="text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setFile(null)}
                            className="p-1.5 hover:bg-muted rounded-full text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                )}

                {file && (
                    <div className="mt-4 flex justify-end">
                        <button
                            onClick={handleSubmit}
                            disabled={loading}
                            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50"
                        >
                            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                            {loading ? 'Uploading...' : 'Upload & Analyze Analysis'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResumeUpload;
