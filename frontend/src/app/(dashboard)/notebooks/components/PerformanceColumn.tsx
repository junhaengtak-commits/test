'use client'

import { PerformanceListResponse } from '@/lib/types/api'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Plus, FileText, Link2, ChevronDown } from 'lucide-react'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'
import { EmptyState } from '@/components/common/EmptyState'
import { AddSourceDialog } from '@/components/sources/AddSourceDialog'
import { AddExistingSourceDialog } from '@/components/sources/AddExistingSourceDialog'
import { SourceCard } from '@/components/sources/SourceCard'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { useSourcesColumnLogic } from '@/lib/hooks/useSourcesColumnLogic'
import { ContextMode } from '@/app/(dashboard)/notebooks/[id]/page'

interface PerformanceColumnProps {
  sources?: PerformanceListResponse[]
  isLoading: boolean
  notebookId: string
  notebookName?: string
  onRefresh?: () => void
  contextSelections?: Record<string, ContextMode>
  onContextModeChange?: (sourceId: string, mode: ContextMode) => void
  sourceType : 'performance' | 'evaluation'
}

export function PerformanceColumn({
  sources,
  isLoading,
  notebookId,
  onRefresh,
  contextSelections,
  onContextModeChange,
  sourceType
}: PerformanceColumnProps) {
  const logic = useSourcesColumnLogic(notebookId, onRefresh)

  return (
    <Card className="h-full flex flex-col flex-1 overflow-hidden">
      <CardHeader className="pb-3 flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Performance Sources</CardTitle>
          <DropdownMenu open={logic.dropdownOpen} onOpenChange={logic.setDropdownOpen}>
            <DropdownMenuTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Source
                <ChevronDown className="h-4 w-4 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => { logic.setDropdownOpen(false); logic.setAddDialogOpen(true); }}>
                <Plus className="h-4 w-4 mr-2" />
                Add New Source
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => { logic.setDropdownOpen(false); logic.setAddExistingDialogOpen(true); }}>
                <Link2 className="h-4 w-4 mr-2" />
                Add Existing Source
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto min-h-0">
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <LoadingSpinner />
          </div>
        ) : !sources || sources.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No performance sources yet"
            description="Add your first performance source to start building your knowledge base."
          />
        ) : (
          <div className="space-y-3">
            {sources.map((source) => (
              <SourceCard
                key={source.id}
                source={source}
                onClick={logic.handleSourceClick}
                onDelete={logic.handleDeleteClick}
                onRetry={logic.handleRetry}
                onRemoveFromNotebook={logic.handleRemoveFromNotebook}
                onRefresh={onRefresh}
                showRemoveFromNotebook={true}
                contextMode={contextSelections?.[source.id]}
                onContextModeChange={onContextModeChange
                  ? (mode) => onContextModeChange(source.id, mode)
                  : undefined
                }
              />
            ))}
          </div>
        )}
      </CardContent>

      <AddSourceDialog
        open={logic.addDialogOpen}
        onOpenChange={logic.setAddDialogOpen}
        defaultNotebookId={notebookId}
        sourceType={sourceType}
      />

      <AddExistingSourceDialog
        open={logic.addExistingDialogOpen}
        onOpenChange={logic.setAddExistingDialogOpen}
        notebookId={notebookId}
        sourceType={sourceType}
        onSuccess={onRefresh}
      />

      <ConfirmDialog
        open={logic.deleteDialogOpen}
        onOpenChange={logic.setDeleteDialogOpen}
        title="Delete Source"
        description="Are you sure you want to delete this source? This action cannot be undone."
        confirmText="Delete"
        onConfirm={logic.handleDeleteConfirm}
        isLoading={logic.deleteSource.isPending}
        confirmVariant="destructive"
      />

      <ConfirmDialog
        open={logic.removeDialogOpen}
        onOpenChange={logic.setRemoveDialogOpen}
        title="Remove Source from Notebook"
        description="Are you sure you want to remove this source from the notebook? The source itself will not be deleted."
        confirmText="Remove"
        onConfirm={logic.handleRemoveConfirm}
        isLoading={logic.removeFromNotebook.isPending}
        confirmVariant="default"
      />
    </Card>
  )
}