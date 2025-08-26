import React, { useState } from 'react';
import './CreatePage.css';
import { useNavigate } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import { db, auth } from '../../firebaseConfig';
import { doc, setDoc, collection } from 'firebase/firestore';
import { storage } from '../../firebaseConfig';
import { ref, uploadString, getDownloadURL, deleteObject } from 'firebase/storage';
import { onAuthStateChanged } from 'firebase/auth';

const CreatePage = () => {
  const navigate = useNavigate();
  const [pages, setPages] = useState([{ images: [], story: '' }]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [selectedImages, setSelectedImages] = useState({});
  const [submissionMessage, setSubmissionMessage] = useState('');

  // Firebase auth listener
  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserEmail(user.email);
      } else {
        navigate('/login');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  // Handle image upload for each page
  const handleImageUpload = (event, pageIndex) => {
    const files = event.target.files;
    if (files) {
      const updatedPages = [...pages];
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          updatedPages[pageIndex].images.push(e.target.result);
          setPages(updatedPages);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  // Update story text for each page
  const handleStoryChange = (event, pageIndex) => {
    const updatedPages = [...pages];
    updatedPages[pageIndex].story = event.target.value;
    setPages(updatedPages);
  };

  // Add a new page
  const addNewPage = () => {
    setPages([...pages, { images: [], story: '' }]);
  };

  // Handle image selection for deletion
  const handleImageSelection = (imgIndex, pageIndex) => {
    const updatedSelectedImages = { ...selectedImages };
    const imageKey = `${pageIndex}-${imgIndex}`;
    if (updatedSelectedImages[imageKey]) {
      delete updatedSelectedImages[imageKey];
    } else {
      updatedSelectedImages[imageKey] = true;
    }
    setSelectedImages(updatedSelectedImages);
  };

  // Delete selected images
  const handleDeleteImages = async () => {
    setIsDeleting(true);
    try {
      const updatedPages = [...pages];
      for (let pageIndex = 0; pageIndex < pages.length; pageIndex++) {
        const page = pages[pageIndex];
        const imagesToDelete = page.images.filter((_, imgIndex) => {
          const imageKey = `${pageIndex}-${imgIndex}`;
          return selectedImages[imageKey];
        });

        for (let imgIndex = 0; imgIndex < imagesToDelete.length; imgIndex++) {
          const imageRef = ref(
            storage,
            `${userEmail}/page-${pageIndex + 1}-img-${imgIndex + 1}`
          );
          await deleteObject(imageRef);
        }

        updatedPages[pageIndex].images = page.images.filter(
          (_, imgIndex) => !selectedImages[`${pageIndex}-${imgIndex}`]
        );
      }
      setPages(updatedPages);
      setSelectedImages({});
      setIsDeleting(false);
    } catch (error) {
      console.error('Error deleting images:', error);
      setIsDeleting(false);
    }
  };

  // Submit the pages to Firestore
  const handleSubmit = async () => {
    setIsSubmitting(true);
    console.log('Submitting pages:', pages); // Debug log
    
    try {
      const pagesWithImageURLs = await Promise.all(
        pages.map(async (page, pageIndex) => {
          console.log(`Processing page ${pageIndex + 1}`); // Debug log
  
          const imageUrls = await Promise.all(
            page.images.map(async (image, imgIndex) => {
              console.log(`Uploading image ${imgIndex + 1} of page ${pageIndex + 1}`); // Debug log
              const imageRef = ref(
                storage,
                `${userEmail}/page-${pageIndex + 1}-img-${imgIndex + 1}`
              );
              await uploadString(imageRef, image, 'data_url');
              const downloadURL = await getDownloadURL(imageRef);
              console.log('Download URL:', downloadURL); // Debug log
              return downloadURL;
            })
          );
  
          return {
            pageNumber: pageIndex + 1,
            images: imageUrls,
            story: page.story,
          };
        })
      );

      const uniqueDocRef = doc(collection(db, 'users', userEmail, 'stories'));
      await setDoc(uniqueDocRef, {
        pages: pagesWithImageURLs,
        createdAt: new Date().toISOString(),
      });

      setSubmissionMessage('✔ Story successfully submitted!');
      setTimeout(() => {
        setIsSubmitting(false);
        navigate('/');
      }, 2000);
    } catch (error) {
      console.error('Error during submission:', error);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="create-page">
      <Navbar />
      <div className="main-content">
        {submissionMessage && <div className="popup-message">✔ {submissionMessage}</div>}

        <div className={`book-container ${submissionMessage ? 'blurred' : ''}`}>
          {pages.map((page, pageIndex) => (
            <div key={pageIndex} className="page">
              <div
                className="dropzone"
                onClick={() => document.getElementById(`fileInput-${pageIndex}`).click()}
              >
                📂 Click or drag to add images
              </div>
              <input
                type="file"
                id={`fileInput-${pageIndex}`}
                style={{ display: 'none' }}
                multiple
                onChange={(e) => handleImageUpload(e, pageIndex)}
              />
              <div className="image-previews">
                {page.images.map((src, imgIndex) => (
                  <div key={imgIndex} className="image-preview-container">
                    <img
                      src={src}
                      alt="Preview"
                      className="image-preview"
                      onClick={() => handleImageSelection(imgIndex, pageIndex)}
                    />
                    {selectedImages[`${pageIndex}-${imgIndex}`] && (
                      <span className="selected-indicator">✔ Selected</span>
                    )}
                  </div>
                ))}
              </div>
              <textarea
                className="story-input"
                placeholder={`🖋 Write your page ${pageIndex + 1} story here...`}
                value={page.story}
                onChange={(e) => handleStoryChange(e, pageIndex)}
              />
            </div>
          ))}
        </div>
        <div className="button-container">
          <button className="add-page-button" onClick={addNewPage}>
            ➕ Add Page
          </button>
          <button
            className="submit-button"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? '⏳ Submitting...' : '✔ Submit'}
          </button>
          <button
            className="delete-button"
            onClick={handleDeleteImages}
            disabled={isDeleting}
          >
            {isDeleting ? '⏳ Deleting...' : '❌ Delete Selected'}
          </button>
        </div>
      </div>
      <div className="warning-container">
        <span>⚠️ If you leave the create page, your progress will be lost.</span>
      </div>
    </div>
  );
};

export default CreatePage;
