import React, { useState, useMemo, Suspense } from 'react'
import { PDFViewer } from '@react-pdf/renderer'
import ResumePDF from './ResumePDF'
// Import badal dain agar path ka masla hai
import { Button } from '../ui/button' 
import { Maximize2, Minimize2, RefreshCw, Loader2 } from 'lucide-react'

// 1. Yahan 'template' ko as a prop receive karein
const ResumePreview = ({ data, template }) => { 
  const [key, setKey] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)

  // 2. Memoize mein 'template' add karein taake template change hote hi PDF update ho
  const pdfDocument = useMemo(() => (
    <ResumePDF data={data} template={template} />
  ), [data, template])

  const handleRefresh = () => {
    setKey((prev) => prev + 1)
  }

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  return (
    <div
      className={`flex flex-col h-full bg-gray-100 ${
        isFullscreen ? 'fixed inset-0 z-50' : ''
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-3 bg-white border-b shadow-sm">
        <div className="flex items-center gap-3">
           <h3 className="font-semibold text-gray-700">Live Preview</h3>
           {/* Visual indicator for current template */}
           <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full uppercase font-bold">
             {template || 'Modern'}
           </span>
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleRefresh}
            title="Refresh Preview"
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* PDF Viewer */}
      <div className="flex-1 p-4 min-h-0">
        <div className="h-full w-full bg-white rounded-lg shadow-lg overflow-hidden border">
          <Suspense
            fallback={
              <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                <span className="ml-2 text-gray-500">Generating PDF...</span>
              </div>
            }
          >
            <PDFViewer
              key={`${key}-${template}`} // Template change par bhi viewer refresh hoga
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
              }}
              showToolbar={true}
            >
              {pdfDocument}
            </PDFViewer>
          </Suspense>
        </div>
      </div>

      {/* Footer */}
      <div className="p-2 bg-white border-t text-center">
        <p className="text-xs text-gray-400 italic">
          Tip: You can change themes in the editor side
        </p>
      </div>
    </div>
  )
}

export default ResumePreview