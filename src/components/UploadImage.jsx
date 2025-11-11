import { useState } from 'react';
import '../styles/UploadImage.css';

const UploadImage = () => {
    const [files, setFiles] = useState([]); // Store selected files
    const [uploadedImages, setUploadedImages] = useState([]); // Store uploaded image URLs for preview

    // Handle form submission
    async function handleSubmit(e) {
        e.preventDefault();

        if (files.length === 0) {
            alert('Please select an image');
            return;
        }

        if (files.length > 2) {
            alert('You can upload a maximum of 2 files at a time');
            return;
        }

        // Prepare form data
        const formData = new FormData();
        for (const file of files) {
            formData.append('s3Images', file);
        }

        try {
            // Send POST request to upload the images
            const response = await fetch('http://localhost:8010/image/upload', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();
            console.log(data);

            // Update uploaded images
            if (data.uploadedImages) {
                setUploadedImages(data.uploadedImages); // Assuming `uploadedImages` contains URLs
            } else {
                alert('Failed to upload images.');
            }
        } catch (error) {
            console.error('Error uploading images:', error);
            alert('Error uploading images. Please try again.');
        }
    }

    // Handle file input changes
    function onImageChange(e) {
        const selectedFiles = Array.from(e.target.files); // Convert FileList to array
        setFiles(selectedFiles);
    }

    // Fetch previously uploaded images
    async function fetchImages() {
        try {
            const response = await fetch('http://localhost:8010/image/fetch');
            const data = await response.json();
            console.log(data);

            if (data.images) {
                setUploadedImages(data.images); // Assuming `images` contains the URLs
            }
        } catch (error) {
            console.error('Error fetching images:', error);
            alert('Error fetching images. Please try again.');
        }
    }

    return (
        <div className="uploadImageContainer">
            <form method="post" onSubmit={handleSubmit} className="uploadForm">
                <input
                    onChange={onImageChange}
                    type="file"
                    accept="image/*"
                    name="image"
                    multiple
                    className="fileInput"
                />
                <button type="submit" className="uploadButton">
                    Upload
                </button>
                <button type="button" onClick={fetchImages} className="fetchButton">
                    Fetch Images
                </button>
            </form>
            <div className="imagePreviewContainer">
                {uploadedImages.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt={`Uploaded ${index + 1}`}
                        className="imageBox"
                    />
                ))}
            </div>
        </div>
    );
};

export default UploadImage;
