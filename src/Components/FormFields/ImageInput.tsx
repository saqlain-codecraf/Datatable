// import { useFormContext, Controller } from 'react-hook-form';
// import { useRef, useState } from 'react';
// import { RiPencilFill,RiDeleteBack2Fill,RiLoader2Fill } from 'react-icons/ri';

// type Props = {
//   name: string;
//   label?: string;
//   placeholderImage?: string;
//   maxSizeMB?: number;
//   allowedTypes?: string[]; // e.g. ['image/jpeg', 'image/png']
// };

// export const ImageInput = ({
//   name,
//   label,
//   placeholderImage = 'https://via.placeholder.com/150?text=Upload',
//   maxSizeMB = 2,
//   allowedTypes = ['image/jpeg', 'image/png'],
// }: Props) => {
//   const { control, formState: { errors }, setError, clearErrors } = useFormContext();
//   const inputRef = useRef<HTMLInputElement>(null);
//   const [preview, setPreview] = useState<string | null>(null);
//   const [isUploading, setIsUploading] = useState(false);

//   const error = errors[name]?.message as string | undefined;

//   const handleFile = async (file: File | null, onChange: (f: File | null) => void) => {
//     if (!file) return;

//     // Validate type
//     if (!allowedTypes.includes(file.type)) {
//       setError(name, { type: 'manual', message: 'Only JPG or PNG allowed' });
//       return;
//     }

//     // Validate size
//     if (file.size > maxSizeMB * 1024 * 1024) {
//       setError(name, { type: 'manual', message: `Max size is ${maxSizeMB}MB` });
//       return;
//     }

//     clearErrors(name);

//     setIsUploading(true);

//     // Simulate async upload or processing
//     setTimeout(() => {
//       const url = URL.createObjectURL(file);
//       setPreview(url);
//       onChange(file);
//       setIsUploading(false);
//     }, 800);
//   };

//   return (
//     <div className="space-y-2">
//       {label && <label className="block font-medium">{label}</label>}

//       <Controller
//         name={name}
//         control={control}
//         render={({ field }) => (
//           <>
//             {/* Hidden input */}
//             <input
//               type="file"
//               accept={allowedTypes.join(',')}
//               ref={inputRef}
//               onChange={(e) => {
//                 const file = e.target.files?.[0];
//                 handleFile(file || null, field.onChange);
//               }}
//               className="hidden"
//             />

//             {/* Upload Preview & Drag Area */}
//             <div
//               className={`relative w-32 h-32 rounded-full border-2 border-dashed ${
//                 error ? 'border-red-500' : 'border-gray-300'
//               } overflow-hidden group cursor-pointer bg-gray-50`}
//               onClick={() => inputRef.current?.click()}
//               onDragOver={(e) => e.preventDefault()}
//               onDrop={(e) => {
//                 e.preventDefault();
//                 const file = e.dataTransfer.files?.[0];
//                 handleFile(file || null, field.onChange);
//               }}
//             >
//               {isUploading ? (
//                 <div className="w-full h-full flex items-center justify-center">
//                   <RiLoader2Fill className="animate-spin text-gray-500" size={24} />
//                 </div>
//               ) : (
//                 <img
//                   src={preview || placeholderImage}
//                   alt="Preview"
//                   className="w-full h-full object-cover"
//                 />
//               )}

//               {/* Hover icons */}
//               {preview && !isUploading && (
//                 <div className="absolute inset-0 bg-black/50 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition">
//                   <button
//                     type="button"
//                     className="text-white hover:text-blue-300"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       inputRef.current?.click();
//                     }}
//                   >
//                     <RiPencilFill size={20} />
//                   </button>
//                   <button
//                     type="button"
//                     className="text-white hover:text-red-300"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       field.onChange(null);
//                       setPreview(null);
//                       if (inputRef.current) inputRef.current.value = '';
//                     }}
//                   >
//                     <RiDeleteBack2Fill size={20} />
//                   </button>
//                 </div>
//               )}
//             </div>

//             {error && <p className="text-red-500 text-sm">{error}</p>}
//           </>
//         )}
//       />
//     </div>
//   );
// };

import {
  DeleteOutlined,
  LoadingOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import { Upload, message } from "antd";
import type { RcFile } from "antd/es/upload/interface";
import { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

type Props = {
  name: string;
  label?: string;
  placeholderImage?: string;
  maxSizeMB?: number;
  allowedTypes?: string[];
};

export const ImageUpload = ({
  name,
  label,
  // placeholderImage = 'https://via.placeholder.com/150?text=Upload',
  maxSizeMB = 2,
  allowedTypes = ["image/jpeg", "image/png"],
}: Props) => {
  const {
    control,
    setError,
    clearErrors,
    formState: { errors },
  } = useFormContext();
  const error = errors[name]?.message as string | undefined;

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const beforeUpload = (file: RcFile): boolean => {
    const isAllowed = allowedTypes.includes(file.type);
    const isLtMaxSize = file.size / 1024 / 1024 < maxSizeMB;

    if (!isAllowed) {
      message.error("Only JPG/PNG files are allowed");
      setError(name, { type: "manual", message: "Only JPG or PNG allowed" });
      return false;
    }

    if (!isLtMaxSize) {
      message.error(`Image must be smaller than ${maxSizeMB}MB`);
      setError(name, { type: "manual", message: `Max size is ${maxSizeMB}MB` });
      return false;
    }

    clearErrors(name);
    return true;
  };

  const getBase64 = (file: RcFile): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(file);
    });

  return (
    <div className="space-y-2">
      {label && <label className="block font-medium">{label}</label>}

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Upload
            showUploadList={false}
            accept={allowedTypes.join(",")}
            beforeUpload={async (file) => {
              if (!beforeUpload(file)) return false;

              setLoading(true);
              try {
                const base64 = await getBase64(file);
                setPreviewUrl(base64);
                field.onChange(file);
              } finally {
                setLoading(false);
              }

              return false; // Prevent actual upload
            }}
            customRequest={() => {}}
          >
            <div
              className={`relative w-32 h-32 rounded-full border border-[var(--primary)] overflow-hidden group cursor-pointer bg-gray-100`}
            >
              {loading ? (
                <div className="w-full h-full flex items-center justify-center">
                  <LoadingOutlined className="text-2xl text-gray-500 animate-spin" />
                </div>
              ) : previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <UploadOutlined className="text-2xl text-gray-400" />
                </div>
              )}

              {/* Hover actions */}
              {previewUrl && !loading && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition">
                  <button
                    type="button"
                    className="text-white hover:text-blue-300"
                    onClick={(e) => {
                      e.stopPropagation();
                      document
                        .querySelector<HTMLInputElement>("input[type=file]")
                        ?.click();
                    }}
                  >
                    <UploadOutlined />
                  </button>
                  <button
                    type="button"
                    className="text-white hover:text-red-300"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewUrl(null);
                      field.onChange(null);
                    }}
                  >
                    <DeleteOutlined />
                  </button>
                </div>
              )}
            </div>
          </Upload>
        )}
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
};
