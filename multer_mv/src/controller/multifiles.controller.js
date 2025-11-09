export const uploadMultipleFiles = (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No files uploaded" });
    }

    res.status(200).json({
      message: "✅ Files uploaded successfully!",
      files: req.files.map((file) => ({
        filename: file.originalname,  
        path: file.path,
        size: file.size,
      })),
    });
  } catch (err) {
    res.status(500).json({ message: "❌ Upload failed", error: err.message });
  }
};
