import React from 'react'

function ResponseTime() {
    return (
        <div className="bg-gray-900 rounded-xl border border-gray-700 col-span-2 row-span-1 p-4 shadow-md flex flex-col h-[25rem] w-full">
            {/* Header */}
            <div className="flex justify-between items-center mb-3">
                <h6 className="text-sm text-gray-400 font-medium">
                    Response Tiome Distribution
                </h6>
            </div>

            {/* Content (Placeholder for chart/table/etc.) */}
            <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
                Chart or Data goes here
            </div>
        </div>
    )
}

export default ResponseTime
