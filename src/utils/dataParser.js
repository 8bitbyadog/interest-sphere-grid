export const parseUserData = (jsonData) => {
    // 1. Check if it matches the internal schema (keys are categories, values have videos array)
    const isInternalFormat = Object.values(jsonData).every(item =>
        item && typeof item === 'object' && Array.isArray(item.videos)
    );

    if (isInternalFormat) {
        return jsonData;
    }

    // 2. Assume it's a raw list of videos (e.g. Google Takeout or simple export)
    // We expect an array of objects. We'll try to group them.
    let videoList = [];
    if (Array.isArray(jsonData)) {
        videoList = jsonData;
    } else if (jsonData.watch_history && Array.isArray(jsonData.watch_history)) {
        // Handle common wrapper keys if present
        videoList = jsonData.watch_history;
    } else {
        console.warn('Unknown data format, returning empty object');
        return {};
    }

    const groupedData = {};
    const colors = [
        '#00f2ff', '#bc13fe', '#ff00de', '#ffeaa7', '#55efc4',
        '#ff7675', '#74b9ff', '#a29bfe', '#fd79a8', '#fab1a0'
    ];
    let colorIndex = 0;

    videoList.forEach((video, index) => {
        // Try to find a category. 
        // Google Takeout uses 'subtitles' for channel name, often a good proxy for category if no other tags exist.
        // Fallback to 'Uncategorized'

        let category = 'Uncategorized';

        if (video.subtitles && video.subtitles.length > 0) {
            category = video.subtitles[0].name;
        } else if (video.channel) {
            category = video.channel;
        }

        if (!groupedData[category]) {
            groupedData[category] = {
                color: colors[colorIndex % colors.length],
                videos: [],
                size: 0
            };
            colorIndex++;
        }

        groupedData[category].videos.push({
            title: video.title || video.titleUrl || `Video ${index}`,
            id: index, // Internal ID
            url: video.titleUrl || video.url || ''
        });
        groupedData[category].size = 10 + (groupedData[category].videos.length * 2); // Dynamic sizing
    });

    return groupedData;
};
