exports.recommendProducts = (products, userHistory) => {

    return products.sort(() => 0.5 - Math.random()).slice(0,5);

};