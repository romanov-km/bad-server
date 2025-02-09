export const safePage = (page: any) => {
    const parsedPage = Number(page);
    return parsedPage > 0 ? parsedPage : 1;
};

export const safeLimit = (limit: any) => Math.min(10, Math.max(1, Number(limit) || 10))
