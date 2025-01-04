// import React, { useState } from "react";

// const SimpleImagePreview = () => {
// 	const [images, setImages] = useState([]);

// 	const handleImageChange = (event) => {
// 		const files = event.target.files;
// 		const imageUrls = Array.from(files).map((file) => URL.createObjectURL(file));
// 		setImages((prevImages) => [...prevImages, ...imageUrls]);
// 	};

// 	const handleRemoveImage = (index) => {
// 		setImages((prevImages) => prevImages.filter((_, i) => i !== index));
// 	};

// 	return (
// 		<div>
// 			<input type="file" multiple onChange={handleImageChange} />
// 			<div>
// 				{images.map((src, index) => (
// 					<div key={index} style={{ position: "relative", display: "inline-block" }}>
// 						<img
// 							src={src}
// 							alt={`Preview ${index + 1}`}
// 							style={{ width: "100px", height: "100px", borderRadius: "5px" }}
// 						/>
// 						<button
// 							onClick={() => handleRemoveImage(index)}
// 							style={{
// 								position: "absolute",
// 								top: "5px",
// 								right: "5px",
// 								background: "red",
// 								color: "white",
// 								border: "none",
// 								borderRadius: "50%",
// 								width: "20px",
// 								height: "20px",
// 								cursor: "pointer",
// 								fontSize: "12px",
// 								display: "flex",
// 								alignItems: "center",
// 								justifyContent: "center",
// 							}}
// 						>
// 							×
// 						</button>
// 					</div>
// 				))}
// 			</div>
// 		</div>
// 	);
// };

// export default SimpleImagePreview;
