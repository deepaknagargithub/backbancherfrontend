import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  useLazyGetAllModulesQuery,
  useUploadPartsFileMutation,
} from "@/redux/slice/api/global/globalApiSlice";
import toast from "react-hot-toast";

type ModuleType = {
  module_id: number;
  module_name: string;
};

const FileUploader = ({ isOpen, setShowUploader }: any) => {
  const [module, setModule] = useState<ModuleType | null>(null);
  const [files, setFiles] = useState<FileList | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  // Api Calls
  const [triggerGetModules, { data, isLoading }] = useLazyGetAllModulesQuery();
  const [uploadPartsFile] = useUploadPartsFileMutation();

  // Supported file types for each module
  const supportedFileTypes = {
    "Parts module": ["svg", "png", "jpg", "jpeg", "glb", "gltf"],
    "Training module": ["mp4", "avi", "mov", "wmv", "flv", "mkv", "webm"],
    "Diagnostics module": [
      "svg",
      "png",
      "jpg",
      "jpeg",
      "glb",
      "gltf",
      "mp4",
      "avi",
      "mov",
      "wmv",
      "flv",
      "mkv",
      "webm",
    ],
  };

  // Handler for file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFiles(e.target.files);
  };

  // Fetch modules when dialog opens
  useEffect(() => {
    const fetch = async () => {
      await triggerGetModules();
    };
    if (isOpen) {
      fetch();
    }
  }, [isOpen, triggerGetModules]);

  // Validate file type based on selected module
  const isValidFileType = (fileName: string, moduleName: string): boolean => {
    const fileExtension = fileName.split(".").pop()?.toLowerCase();
    const allowedExtensions =
      supportedFileTypes[moduleName as keyof typeof supportedFileTypes] || [];
    return allowedExtensions.includes(fileExtension || "");
  };

  // Get normalized module name for API
  const getNormalizedModuleName = (moduleName: string): string => {
    const normalizedNames: { [key: string]: string } = {
      "parts module": "Parts Module",
      "training module": "Training Module",
      "diagnostics module": "Diagnostics Module",
    };
    return normalizedNames[moduleName.toLowerCase()] || moduleName;
  };

  // Handle file upload
  const handleUpload = async () => {
    if (!module) {
      toast.error("Please select a module first.");
      return;
    }

    if (!files || files.length === 0) {
      toast.error("No file selected. Please choose at least one file.");
      return;
    }

    setLoading(true);

    try {
      for (const file of Array.from(files)) {
        // Check if file type is supported for the selected module
        if (!isValidFileType(file.name, module.module_name)) {
          toast.error(
            `File type not supported for ${module.module_name}. File: ${file.name}`
          );
          continue;
        }

        // Special handling for Training module (videos)
        if (module.module_name.toLowerCase() === "training module") {
          const fileExtension = file.name.split(".").pop()?.toLowerCase();
          const videoExtensions = [
            "mp4",
            "avi",
            "mov",
            "wmv",
            "flv",
            "mkv",
            "webm",
          ];

          if (!videoExtensions.includes(fileExtension || "")) {
            toast.error(
              `Training module only supports video files. Invalid file: ${file.name}`
            );
            continue;
          }
        }

        // Special handling for Parts module (images and 3D files)
        if (module.module_name.toLowerCase() === "parts module") {
          const fileExtension = file.name.split(".").pop()?.toLowerCase();
          const imageAnd3DExtensions = [
            "svg",
            "png",
            "jpg",
            "jpeg",
            "glb",
            "gltf",
          ];

          if (!imageAnd3DExtensions.includes(fileExtension || "")) {
            toast.error(
              `Parts module only supports image and 3D files. Invalid file: ${file.name}`
            );
            continue;
          }
        }

        try {
          const normalizedModuleName = getNormalizedModuleName(
            module.module_name
          );

          await uploadPartsFile({
            module_id: Number(module.module_id),
            module_name: normalizedModuleName,
            file,
          }).unwrap();

          toast.success(`File uploaded successfully: ${file.name}`);
        } catch (error) {
          toast.error(`Upload failed for file: ${file.name}`);
        }
      }

      // Clear state and input field after successful uploads
      setFiles(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setShowUploader();
    } catch (err) {
      console.error(err);
      toast.error("Error uploading files.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => setShowUploader()}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center">
            Upload Files
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label className="mb-2 block">Select Module:</Label>
            <Select
              onValueChange={(value) =>
                setModule(
                  data?.data.find((m) => m.module_id.toString() === value) ||
                    null
                )
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Module" />
              </SelectTrigger>
              <SelectContent>
                {isLoading && (
                  <SelectItem value="loading" disabled>
                    Loading modules...
                  </SelectItem>
                )}
                {data?.data?.map((mod) => (
                  <SelectItem
                    key={mod.module_id}
                    value={mod.module_id.toString()}
                  >
                    {mod.module_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="block mb-2 font-medium">Choose Files:</Label>
            <Input
              type="file"
              multiple
              onChange={handleFileChange}
              ref={fileInputRef}
              accept={
                module?.module_name.toLowerCase() === "training module"
                  ? "video/*"
                  : module?.module_name.toLowerCase() === "parts module"
                  ? "image/*,.glb,.gltf,.svg"
                  : "*"
              }
            />
          </div>

          <Button
            onClick={handleUpload}
            disabled={loading || !module || !files}
            className="w-full"
          >
            {loading ? "Uploading..." : "Upload Files"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FileUploader;
