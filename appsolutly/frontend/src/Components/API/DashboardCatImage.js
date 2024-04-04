import React, { useState, useEffect } from 'react';

const CatImage = () => {
    const [catImage, setCatImage] = useState(null);

    useEffect(() => {
        const fetchRandomCatImage = async () => {
            try {
                // Endpunkt der Bild-API mit allen verfügbaren Bildern
                const response = await fetch('https://cataas.com/api/cats');

                // Überprüfen des Statuses der Antwort
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }

                // Bildinformationen aus Antwort extrahieren
                const catImageData = await response.json();

                // Zufälliges Bild auswählen
                const randomCatImage = catImageData[Math.floor(Math.random() * catImageData.length)] || null;

                setCatImage(randomCatImage);

                // Bild ID verwenden
                const currentImageId = randomCatImage?._id;

                // Bild mit ID abrufen
                if (currentImageId) {
                    const imageResponse = await fetch(`https://cataas.com/cat/${currentImageId}`);

                    if (imageResponse.ok) {
                        // Bild als blob
                        const imageBlob = await imageResponse.blob();
                        console.log('Image Blob:', imageBlob);
                    } else {
                        console.error('Error fetching cat image by ID:', imageResponse.status);
                    }
                }
            } catch (error) {
                console.error('Error fetching random cat image:', error);
            }
        };

        fetchRandomCatImage();
    }, []);

    return (
        <div className="w-full h-auto">
            <h1 className="text-2xl font-bold mb-4">Random Cat Image</h1>
            {catImage && (
                <div>
                    <img src={`https://cataas.com/cat/${catImage._id}`} alt="Cat" className="w-full h-full object-cover" />
                    <p>Size: {catImage.size} bytes</p>
                    <p>Tags: {catImage.tags.join(', ')}</p>
                </div>
            )}
        </div>
    );
};

//<img src={`https://cataas.com/cat/${catImage._id}`} alt="Cat" className="w-full h-full object-cover" />

export default CatImage;






