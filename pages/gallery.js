import React, { useEffect, useState } from "react";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Async function using async/await
  const fetchGalleryImages = async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          "https://imgcdn.stablediffusionweb.com/2024/11/26/7c24582c-7f8a-45db-884f-ce9927d8ed2d.jpg",
          "https://images.inc.com/uploaded_files/image/1920x1080/getty_473909426_129584.jpg",
          "https://img.freepik.com/premium-photo/business-meeting_1029469-33262.jpg",
          "https://img.freepik.com/premium-photo/business-meeting_1029469-33176.jpg",
          "https://d.newsweek.com/en/full/2281959/business-meeting.jpg",
          "https://blog.ipleaders.in/wp-content/uploads/2024/09/corporate-governance-boardroom-discussion.png.jpg",
        ]);
      }, 2000);
    });
  };

  useEffect(() => {
    const getImages = async () => {
      try {
        const data = await fetchGalleryImages();
        setImages(data);
      } catch (error) {
        console.error("Error fetching gallery images:", error);
      } finally {
        setLoading(false);
      }
    };

    getImages();
  }, []);

  return (
    <div>
      <section className="text-gray-600 body-font">
        <div className="container px-5 py-24 mx-auto flex flex-wrap">
          <div className="flex w-full mb-20 flex-wrap">
            <h1 className="sm:text-3xl text-2xl font-medium title-font text-gray-900 lg:w-1/3 lg:mb-0 mb-4">
              Master Cleanse Reliac Heirloom
            </h1>
            <p className="lg:pl-6 lg:w-2/3 mx-auto leading-relaxed text-base">
              Whatever cardigan tote bag tumblr hexagon brooklyn asymmetrical gentrify, subway tile poke farm-to-table.
            </p>
          </div>

          {loading ? (
            <p className="text-center w-full">Loading gallery...</p>
          ) : (
            <div className="flex flex-wrap md:-m-2 -m-1">
              {images.length > 0 && (
                <>
                  <div className="flex flex-wrap w-1/2">
                    <div className="md:p-2 p-1 w-1/2">
                      <img
                        alt="gallery"
                        className="w-full object-cover h-full object-center block"
                        src={images[0]}
                      />
                    </div>
                    <div className="md:p-2 p-1 w-1/2">
                      <img
                        alt="gallery"
                        className="w-full object-cover h-full object-center block"
                        src={images[1]}
                      />
                    </div>
                    <div className="md:p-2 p-1 w-full">
                      <img
                        alt="gallery"
                        className="w-full h-full object-cover object-center block"
                        src={images[2]}
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap w-1/2">
                    <div className="md:p-2 p-1 w-full">
                      <img
                        alt="gallery"
                        className="w-full h-full object-cover object-center block"
                        src={images[3]}
                      />
                    </div>
                    <div className="md:p-2 p-1 w-1/2">
                      <img
                        alt="gallery"
                        className="w-full object-cover h-full object-center block"
                        src={images[4]}
                      />
                    </div>
                    <div className="md:p-2 p-1 w-1/2">
                      <img
                        alt="gallery"
                        className="w-full object-cover h-full object-center block"
                        src={images[5]}
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Gallery;
