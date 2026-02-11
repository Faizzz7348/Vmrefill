import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { CheckSquare, AlertTriangle } from "lucide-react"

interface ChecklistDialogProps {
  open: boolean
  onClose: () => void
  machineId: string
  machineName: string
}

interface ChecklistItem {
  id: string
  label: string
  checked: boolean
  required?: boolean
}

export default function ChecklistDialog({
  open,
  onClose,
  machineId,
  machineName,
}: ChecklistDialogProps) {
  const [preRefillChecks, setPreRefillChecks] = useState<ChecklistItem[]>([
    { id: "1", label: "Machine is powered on and functioning", checked: false, required: true },
    { id: "2", label: "Machine door opens and closes properly", checked: false, required: true },
    { id: "3", label: "Temperature is at correct level (2-8°C)", checked: false, required: true },
    { id: "4", label: "Payment system is working", checked: false, required: true },
    { id: "5", label: "Display screen is clear and functioning", checked: false },
  ])

  const [safetyChecks, setSafetyChecks] = useState<ChecklistItem[]>([
    { id: "6", label: "Wear appropriate PPE (gloves, hairnet)", checked: false, required: true },
    { id: "7", label: "Check expiry dates of all products", checked: false, required: true },
    { id: "8", label: "Verify cold chain was maintained during transport", checked: false, required: true },
    { id: "9", label: "Sanitize hands before handling products", checked: false, required: true },
  ])

  const [machineCondition, setMachineCondition] = useState<ChecklistItem[]>([
    { id: "10", label: "Interior is clean and free of debris", checked: false },
    { id: "11", label: "No visible damage to shelves or dispensing mechanism", checked: false },
    { id: "12", label: "LED lights are working properly", checked: false },
    { id: "13", label: "No unusual odors inside machine", checked: false, required: true },
  ])

  const [postRefillChecks, setPostRefillChecks] = useState<ChecklistItem[]>([
    { id: "14", label: "All products are properly stocked and aligned", checked: false, required: true },
    { id: "15", label: "Product labels are visible and facing forward", checked: false },
    { id: "16", label: "Performed test vend to ensure dispensing works", checked: false, required: true },
    { id: "17", label: "Door is securely closed and locked", checked: false, required: true },
    { id: "18", label: "Removed all packaging and trash from location", checked: false, required: true },
  ])

  const [remarks, setRemarks] = useState("")

  const handleCheckChange = (
    items: ChecklistItem[],
    setItems: React.Dispatch<React.SetStateAction<ChecklistItem[]>>,
    id: string
  ) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ))
  }

  const allRequiredChecked = () => {
    const allItems = [...preRefillChecks, ...safetyChecks, ...machineCondition, ...postRefillChecks]
    const requiredItems = allItems.filter(item => item.required)
    return requiredItems.every(item => item.checked)
  }

  const handleSubmit = () => {
    const checklistData = {
      machineId,
      machineName,
      timestamp: new Date().toISOString(),
      preRefillChecks,
      safetyChecks,
      machineCondition,
      postRefillChecks,
      remarks,
    }
    console.log("Checklist submitted:", checklistData)
    // TODO: Save to database
    onClose()
  }

  const renderChecklistSection = (
    title: string,
    items: ChecklistItem[],
    setItems: React.Dispatch<React.SetStateAction<ChecklistItem[]>>
  ) => (
    <div className="space-y-3">
      <h3 className="font-semibold text-sm flex items-center gap-2">
        <CheckSquare className="h-4 w-4 text-primary" />
        {title}
      </h3>
      <div className="space-y-2 pl-6">
        {items.map((item) => (
          <div key={item.id} className="flex items-start space-x-2">
            <Checkbox
              id={item.id}
              checked={item.checked}
              onCheckedChange={() => handleCheckChange(items, setItems, item.id)}
            />
            <Label
              htmlFor={item.id}
              className="text-sm font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
            >
              {item.label}
              {item.required && (
                <span className="text-destructive ml-1">*</span>
              )}
            </Label>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CheckSquare className="h-5 w-5 text-primary" />
            Refill Checklist
          </DialogTitle>
          <DialogDescription>
            Complete the checklist for <strong>{machineName}</strong> ({machineId})
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="space-y-6">
            {!allRequiredChecked() && (
              <div className="flex items-start gap-2 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
                <p className="text-sm text-amber-700 dark:text-amber-400">
                  Please complete all required items marked with <span className="text-destructive">*</span>
                </p>
              </div>
            )}

            {renderChecklistSection("Pre-Refill Checks", preRefillChecks, setPreRefillChecks)}
            <Separator />
            
            {renderChecklistSection("Safety & Hygiene Checks", safetyChecks, setSafetyChecks)}
            <Separator />
            
            {renderChecklistSection("Machine Condition", machineCondition, setMachineCondition)}
            <Separator />
            
            {renderChecklistSection("Post-Refill Checks", postRefillChecks, setPostRefillChecks)}
            <Separator />

            <div className="space-y-2">
              <Label htmlFor="remarks" className="text-sm font-semibold">
                Additional Remarks / Issues Found
              </Label>
              <Textarea
                id="remarks"
                placeholder="Enter any additional notes, observations, or issues found during the refill process..."
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                rows={4}
                className="resize-none"
              />
            </div>
          </div>
        </ScrollArea>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={!allRequiredChecked()}>
            Submit Checklist
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
