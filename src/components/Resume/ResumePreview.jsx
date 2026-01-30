import React, { useState, useMemo, Suspense } from 'react'
import { PDFViewer } from '@react-pdf/renderer'
import ResumePDF from './ResumePDF'
import { Button } from '@/components/ui/button'
import { Maximize2, Minimize2, RefreshCw, Loader2 } from 'lucide-react'

const ResumePreview = ({ data }) => {
  const [key, setKey] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)

  // Memoize the PDF document to prevent unnecessary re-renders
  const pdfDocument = useMemo(() => <ResumePDF data={data} />, [data])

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
      {/* Preview Header */}
      <div className="flex items-center justify-between p-3 bg-white border-b">
        <h3 className="font-semibold text-gray-700">Live Preview</h3>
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
        <div className="h-full w-full bg-white rounded-lg shadow-lg overflow-hidden">
          <Suspense
            fallback={
              <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-2 text-muted-foreground">Loading PDF...</span>
              </div>
            }
          >
            <PDFViewer
              key={key}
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

      {/* Preview Footer */}
      <div className="p-2 bg-white border-t text-center">
        <p className="text-xs text-muted-foreground">
          A4 Format • Real-time updates as you type
        </p>
      </div>
    </div>
  )
}

export default ResumePreview
