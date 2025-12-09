import React from 'react';

export const Skeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return <div className={`animate-pulse bg-gray-200 rounded ${className}`}></div>;
};

export const PropertyCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 h-full">
      <div className="aspect-[4/3] bg-gray-200 animate-pulse relative">
         <div className="absolute top-4 left-4 h-6 w-20 bg-gray-300 rounded" />
      </div>
      <div className="p-5 space-y-4">
        <Skeleton className="h-3 w-1/3" />
        <Skeleton className="h-6 w-3/4" />
        <div className="flex justify-between pt-4 border-t border-gray-100">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-16" />
        </div>
      </div>
    </div>
  );
};

export const PropertyDetailSkeleton: React.FC = () => {
  return (
    <div className="bg-white pb-20">
      {/* Gallery Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[50vh] md:h-[60vh] animate-pulse">
        <div className="md:col-span-2 bg-gray-200 h-full" />
        <div className="hidden md:grid grid-rows-2 gap-2 h-full">
           <div className="bg-gray-200 h-full" />
           <div className="bg-gray-200 h-full" />
        </div>
        <div className="hidden md:grid grid-rows-2 gap-2 h-full">
           <div className="bg-gray-200 h-full" />
           <div className="bg-gray-200 h-full" />
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 mt-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content Skeleton */}
          <div className="lg:w-2/3 space-y-8">
            <div className="border-b border-gray-100 pb-8 space-y-4">
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <div className="flex gap-8 pt-4">
                <Skeleton className="h-12 w-24" />
                <Skeleton className="h-12 w-24" />
                <Skeleton className="h-12 w-24" />
              </div>
            </div>
            <div className="space-y-4">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
            <div className="space-y-4">
               <Skeleton className="h-8 w-48" />
               <div className="grid grid-cols-3 gap-4">
                 {[1,2,3,4,5,6].map(i => <Skeleton key={i} className="h-6 w-full" />)}
               </div>
            </div>
          </div>
          {/* Sidebar Skeleton */}
          <div className="lg:w-1/3">
             <div className="space-y-6">
               <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 h-80 animate-pulse bg-gray-50" />
               <div className="bg-white border border-gray-200 rounded-xl p-6 h-40 animate-pulse bg-gray-50" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
