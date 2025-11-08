import React, { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Calendar, UploadCloud } from "lucide-react";

export default function LeaveApplication() {
  const [open, setOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // handle file selection
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Optional: size limit check (5 MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("File size should not exceed 5MB.");
        return;
      }
      setSelectedFile(file);
    }
  };

  // open file dialog
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex justify-center mt-10">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl shadow-lg transition-all">
            Apply for Leave
          </Button>
        </DialogTrigger>

        <DialogContent className="sm:max-w-md rounded-2xl p-6 shadow-xl border border-gray-200 bg-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-gray-800">
              Apply Leave
            </DialogTitle>
          </DialogHeader>

          {/* Leave Type */}
          <div className="space-y-1">
            <Label htmlFor="leaveType" className="text-sm font-medium">
              Leave Type
            </Label>
            <Select>
              <SelectTrigger id="leaveType">
                <SelectValue placeholder="Select leave type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sick">Sick Leave</SelectItem>
                <SelectItem value="casual">Casual Leave</SelectItem>
                <SelectItem value="earned">Earned Leave</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label htmlFor="from">From</Label>
              <div className="relative">
                <Input type="date" id="from" className="pr-10" />
                <Calendar className="absolute right-3 top-2.5 text-gray-400 w-4 h-4" />
              </div>
            </div>
            <div className="space-y-1">
              <Label htmlFor="to">To</Label>
              <div className="relative">
                <Input type="date" id="to" className="pr-10" />
                <Calendar className="absolute right-3 top-2.5 text-gray-400 w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Leave Reason */}
          <div className="space-y-1">
            <Label htmlFor="reason">Leave Reason</Label>
            <Textarea
              id="reason"
              placeholder="State your reason for leave"
              className="resize-none"
              maxLength={500}
            />
            <p className="text-xs text-gray-400">Max 500 characters</p>
          </div>

          {/* Attachment */}
          <div className="space-y-2">
            <Label>Attachment</Label>
            <div
              onClick={handleUploadClick}
              className="border-2 border-dashed border-gray-300 rounded-xl py-6 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-400 transition"
            >
              <UploadCloud className="w-6 h-6 text-indigo-500 mb-2" />
              <p className="text-sm text-gray-600">
                Click here or drag file to upload
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Supported formats: jpeg, png, pdf (Max 5MB)
              </p>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".jpg,.jpeg,.png,.pdf"
                className="hidden"
              />
            </div>

            {selectedFile && (
              <div className="mt-2 bg-gray-50 p-3 rounded-lg border text-sm text-gray-700 flex justify-between items-center">
                <span>
                  📄 {selectedFile.name}{" "}
                  <span className="text-gray-400 text-xs">
                    ({(selectedFile.size / 1024).toFixed(1)} KB)
                  </span>
                </span>
                <button
                  onClick={() => setSelectedFile(null)}
                  className="text-red-500 text-xs hover:underline"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md mt-4">
            Apply Leave
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
