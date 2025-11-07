import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function Loading() {
  return (
    <div className="flex-grow w-full">
      <Skeleton className="h-2 w-full rounded-none" />
      <main className="container mx-auto px-4 md:px-6 py-8 lg:py-12">
        <div className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden mb-8 lg:mb-12">
            <Skeleton className="w-full h-full" />
        </div>
        
        <Card className="max-w-4xl mx-auto border-none shadow-xl rounded-2xl">
            <CardHeader>
                <Skeleton className="h-10 w-3/4" />
            </CardHeader>
            <CardContent className="space-y-8">
                <div className="space-y-4">
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-5 w-5/6" />
                </div>
                <div className="flex gap-4">
                    <Skeleton className="h-12 w-48 rounded-full" />
                    <Skeleton className="h-12 w-48 rounded-full" />
                </div>
                <div className="space-y-10 pt-8">
                    {[1, 2].map((i) => (
                        <div key={i} className="space-y-4">
                            <Skeleton className="h-6 w-1/2" />
                            <div className="space-y-3 pl-4">
                                <Skeleton className="h-8 w-full" />
                                <Skeleton className="h-8 w-full" />
                                <Skeleton className="h-8 w-full" />
                            </div>
                             <Skeleton className="h-12 w-40 rounded-full" />
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
