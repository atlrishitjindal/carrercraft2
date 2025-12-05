const OverviewPage = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
                <p className="text-muted-foreground">Welcome back, here's what's happening with your job search today.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {/* Metric Cards will go here */}
                <div className="p-6 bg-card rounded-lg border shadow-sm">
                    <h3 className="text-sm font-medium text-muted-foreground">Total Applications</h3>
                    <p className="text-2xl font-bold mt-2">12</p>
                </div>
                <div className="p-6 bg-card rounded-lg border shadow-sm">
                    <h3 className="text-sm font-medium text-muted-foreground">Interviews Scheduled</h3>
                    <p className="text-2xl font-bold mt-2">3</p>
                </div>
                <div className="p-6 bg-card rounded-lg border shadow-sm">
                    <h3 className="text-sm font-medium text-muted-foreground">Resume Score</h3>
                    <p className="text-2xl font-bold mt-2 text-green-600">85%</p>
                </div>
                <div className="p-6 bg-card rounded-lg border shadow-sm">
                    <h3 className="text-sm font-medium text-muted-foreground">Profile Views</h3>
                    <p className="text-2xl font-bold mt-2">48</p>
                </div>
            </div>
        </div>
    );
};

export default OverviewPage;
