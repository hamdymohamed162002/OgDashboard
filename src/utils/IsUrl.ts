const isURL = (str: string): boolean => {
    const urlPattern = /^(https?:\/\/[^\s]+)/; // Matches strings starting with http:// or https://
    return urlPattern.test(str);
  };
  
  const isBase64Image = (str: string): boolean => {
    const base64Pattern = /^data:image\/(png|jpeg|jpg|gif|bmp|webp);base64,/; // Matches Base64 image prefixes
    return base64Pattern.test(str);
  };
  
  export { isURL, isBase64Image };
  