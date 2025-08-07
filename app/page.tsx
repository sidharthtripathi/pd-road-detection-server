'use client';
import { Button } from '@/components/ui/button';
import { Dropzone, DropzoneContent, DropzoneEmptyState } from '@/components/ui/kibo-ui/dropzone';
import { useState } from 'react';
import { storage , IMG_BUCKET_ID,VID_BUCKET_ID} from '@/appwrite/appwrite';
import { ID } from 'appwrite';
import { Alert, AlertTitle } from '@/components/ui/alert';

const Upload = () => {
    const [files, setFiles] = useState<File[] | undefined>();
    const [uploading, setUploading] = useState(false);

    const handleDrop = (files: File[]) => {
        setFiles(files);
    };
    const [alertTitle, setAlert] = useState<undefined | string>(undefined)

    const handleUpload = async () => {
        if (!files || files.length === 0) return;
        setUploading(true);
        try {
            const file = files[0];
            let bucketId = "";
            if (file.type.startsWith('image/')) {
                bucketId = IMG_BUCKET_ID;
            } else if (file.type.startsWith('video/')) {
                bucketId = VID_BUCKET_ID;
            } else {
                alert('Unsupported file type!');
                setUploading(false);
                return;
            }
            console.log("uploading vid")
            const res = await storage.createFile(
                bucketId,
                ID.unique(),
                file
            );
            console.log("uploaded vid")
            setAlert(res.$id);
            setFiles(undefined);
            await fetch('/api/notify-upload', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fileId: res.$id,bucketID : res.bucketId}),
            });
        } catch (error) {
            alert('Upload failed!');
            console.error(error);
        }
        setUploading(false);
    };

    return (
        <div className='max-w-xl mx-auto'>
            <Dropzone
                accept={{ 'image/*': [], 'video/*': [] }}
                maxFiles={1}
                maxSize={1024 * 1024 * 100}
                minSize={1024}
                onDrop={handleDrop}
                onError={console.error}
                src={files}
            >
                <DropzoneEmptyState />
                <DropzoneContent />
            </Dropzone>
            <div className='flex flex-col mt-4'>
                <Button
                    onClick={handleUpload}
                    disabled={!files || files.length === 0 || uploading}
                    style={{ height: 40 }}
                >
                    {uploading ? 'Uploading...' : 'Upload'}

                </Button>
                {
                    alertTitle && <Alert>
                        <AlertTitle>{alertTitle}</AlertTitle>
                    </Alert>
                }


            </div>
        </div>
    );
};

export default Upload;