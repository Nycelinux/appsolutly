/*
 get post property filters trough query param
  parameter query to extract category and tag filters if available
 returns {{}} filter object optionally with category and tags
 */
export const generatePostFilters = (query) => {
    const filters = {};

    // Apply filters based on query parameters
    if (query.category) {
        const categories = query.category.split(',');
        filters.category = {$in: categories};
    }
    if (query.tags) {
        const tags = query.tags.split(',');
        filters.tags = {$all: tags};
    }

    return filters;
};

/*
 get content filter from query param,
 param query to extract search param
  returns {{}|{content: {$regex, $options: string}}} empty object or content filter
 */
export const generatePostSearchFilter = (query) => {
    // Apply search filter based on query parameters
    if (query.search) {
        return {
            // use case-insensitive regex
            content: {$regex: query.search, $options: 'i'}
        };
    }

    // Return empty object, if no search query provided
    return {};
};