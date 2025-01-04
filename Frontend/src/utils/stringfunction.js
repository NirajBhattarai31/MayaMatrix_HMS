 const toTitleCase = (str) => {
    return str
        .toLowerCase() // Convert to lowercase
        .split(' ') // Split into words
        .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize first letter
        .join(' '); // Rejoin words
};

export default toTitleCase;
